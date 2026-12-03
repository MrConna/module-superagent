// 模块包的接线自检：把 client.js 当成浏览器里的加载器运行一次，再把宿主产物当 ESM 跑一遍。
//
// 为什么值得有：宿主侧挂没挂上，curl /panels 就能看见；浏览器侧挂没挂上，过去只能靠"刷个页面看看"。
// 这个脚本复刻 dsh 加载器的**契约**（`window.__ModuleLoader__.load({ id, factory })` + `factory(require)`），
// 于是"模块注册的卡片到底进没进外壳"变成一条机器判据，而不再是人的眼睛。
//
// ★ 这份脚本验的是**形状**加**这个模块自己的故事**：接一件事、问一个问题、答一次、报一次受阻、
//   停掉一次、记一轮快筛。模板自己的"真读"在 `scripts/smoke.assert.mjs` 里。
//
// 负例在中间：服务不在的时候必须**报出来**，不许静默通过 —— 静默的模块是最难查的那种坏。

import { readFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createFlowHost, createLongTaskHost } from '@dsh-workbench/shared/host';

const PLUGIN_ID = '@dsh-workbench/module-superagent';
const UNIT_ID = 'superagent';
const QUEUE_ROUTE = `${UNIT_ID}/queue`;
const PREFS_ROUTE = `${UNIT_ID}/prefs`;
const ANSWER_RESOURCE = `${UNIT_ID}-answer`;
const STOP_RESOURCE = `${UNIT_ID}-stop`;
const TOOLS = {
  queue: `${UNIT_ID}_queue`,
  accept: `${UNIT_ID}_accept`,
  ask: `${UNIT_ID}_ask`,
  report: `${UNIT_ID}_report`,
};
const moduleDir = dirname(dirname(fileURLToPath(import.meta.url)));
const failures = [];

function check(name, ok, detail) {
  if (ok) {
    console.log(`✅ ${name}`);
    return;
  }
  failures.push(name);
  console.log(`❌ ${name}${detail === undefined ? '' : ` —— ${detail}`}`);
}

/**
 * 什么属性都拿得到、什么调用都返回自己的替身 —— 这样"模块用了 kit 的哪个成员"就不再是
 * 这份脚本要知道的事（`check:cards` 用的是同一招）。真红只留给模块自己的代码。
 */
function anyStub(path = 'stub') {
  const target = function () {
    return anyStub(`${path}()`);
  };
  return new Proxy(target, {
    get(_target, key) {
      if (key === Symbol.toPrimitive) return () => 0;
      if (key === Symbol.iterator) return function* () {};
      if (key === 'then') return undefined;
      if (key === 'length') return 0;
      if (key === 'toString') return () => path;
      return anyStub(`${path}.${String(key)}`);
    },
    apply() {
      return anyStub(`${path}()`);
    },
  });
}

/** 外壳 kit 的替身：**三个桶都必须在** —— 卡片是在模块顶层解构 kit 的，少一个桶是 import 那一刻就抛。 */
function fakeKit() {
  return {
    hooks: new Proxy({}, { get: () => () => anyStub('hook') }),
    components: new Proxy({}, { get: () => () => null }),
    api: new Proxy({}, { get: () => () => anyStub('api') }),
    lib: anyStub('lib'),
  };
}

const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const externals = new Set([
  '@dsh-workbench/core/client',
  ...(manifest.dsh?.client?.inject ?? []),
  ...(manifest.dsh?.client?.external ?? []),
]);

function moduleRequire(name) {
  if (name === 'react') {
    // 必须是**真的元素对象**：返回 null 的话，"卡片画得出来"这类断言会永远假红。
    return {
      createElement: (type, props, ...children) => ({ type, props: props ?? {}, children }),
      useState: (initial) => [typeof initial === 'function' ? initial() : initial, () => {}],
    };
  }
  if (name === '@dsh-workbench/core/client') return { kit: fakeKit() };
  if (externals.has(name)) return anyStub(`require(${name})`);
  throw new Error(`模块包不该 require ${JSON.stringify(name)}：模块表里只有外壳的 seed 词与外部声明`);
}

let boot = null;
globalThis.window = {
  __ModuleLoader__: {
    load(entry) {
      boot = entry;
    },
  },
};

await import(new URL('../client.js', import.meta.url).href);

check('client.js 调用 __ModuleLoader__.load()', boot !== null);
check('模块 id 等于包名', boot?.id === PLUGIN_ID, boot?.id);
if (boot === null) {
  console.error(`\n${failures.length} 条没过`);
  process.exit(1);
}

const pluginExports = boot.factory(moduleRequire);
check(
  '注入 workbenchUnits（外壳交出来的那个服务名）',
  Array.isArray(pluginExports.inject) && pluginExports.inject.includes('workbenchUnits'),
  String(pluginExports.inject),
);
check('导出了 apply', typeof pluginExports.apply === 'function');

const faces = [];
const ctx = {
  get: (name) =>
    name === 'workbenchUnits'
      ? {
          registerUnit(face) {
            faces.push(face);
            return () => {};
          },
        }
      : undefined,
  effect: (fn) => {
    fn();
  },
};

pluginExports.apply(ctx);
check('卡片真的注册进了外壳', faces.length === 1, `注册了 ${faces.length} 个`);
check(`注册的是 ${UNIT_ID} 单元`, faces[0]?.unit === UNIT_ID, faces[0]?.unit);
check('卡片是个能画的组件', typeof faces[0]?.card === 'function');
check(
  '面只交 unit（标题与顺序住在 package.json 的 dsh.workbench 里，由外壳按 unit 交给浏览器）',
  faces[0]?.manifest === undefined,
  JSON.stringify(faces[0]?.manifest),
);
check(
  '卡片在空数据下也画得出来（不许抛）',
  (() => {
    try {
      return (
        faces[0].card({ world: { current: {} }, refreshToken: 0, onRefresh: () => {}, t: (key) => key }) != null
      );
    } catch {
      return false;
    }
  })(),
);

const warnings = [];
const realWarn = console.warn;
console.warn = (...args) => warnings.push(args.join(' '));
pluginExports.apply({
  get: () => undefined,
  effect: (fn) => {
    fn();
  },
});
console.warn = realWarn;

check(
  '负例：外壳没交服务时必须报出来（不许静默通过）',
  warnings.some((line) => line.includes('workbenchUnits')),
  warnings.join(' | '),
);

// ── 宿主产物：面注册得对不对 ──────────────────────────────────────────────
const hostExports = await import(new URL('../dist/host.js', import.meta.url).href);
check('宿主产物导出了 apply', typeof hostExports.apply === 'function');
check(
  '宿主产物也注入 workbenchUnits',
  Array.isArray(hostExports.inject) && hostExports.inject.includes('workbenchUnits'),
);

const hostFaces = [];
hostExports.apply({
  get: (name) =>
    name === 'workbenchUnits'
      ? {
          register(face) {
            hostFaces.push(face);
            return () => {};
          },
        }
      : undefined,
  effect: (fn) => {
    fn();
  },
  logger: { warn: () => {} },
});

check('宿主面注册进了外壳', hostFaces.length === 1, `注册了 ${hostFaces.length} 个`);
// 给一份最小 deps：宿主面的 `mount(deps)` 会去 `deps.ctx.get('tools')` / `deps.store` 拿东西，
// 少一个都可能在这里崩 —— 而那不是模块的错。
const registeredTools = [];
const moduleFiles = new Map();
function moduleStore(workspace) {
  const at = moduleFiles.get(workspace) ?? new Map();
  moduleFiles.set(workspace, at);
  return {
    read: (name) => at.get(name) ?? null,
    write: (name, value) => {
      at.set(name, value);
    },
    remove: (name) => {
      at.delete(name);
    },
    list: () => [...at.keys()],
  };
}
const flowHost = createFlowHost();
const longTaskHost = createLongTaskHost({ scope: `smoke-${UNIT_ID}`, unit: UNIT_ID, bump: () => {} });
const hostDeps = {
  ctx: {
    get: (name) =>
      name === 'tools'
        ? {
            register(tool) {
              registeredTools.push(tool);
              return () => {};
            },
          }
        : undefined,
    effect: (fn) => {
      fn();
    },
    provide: () => {},
    logger: { warn: () => {} },
  },
  logger: { warn: () => {} },
  manifest: { id: UNIT_ID },
  manifests: () => [],
  ownedUnits: () => [],
  data: (() => {
    const missing = async () => ({ ok: false, error: { code: 'invalid-request', message: 'smoke: 没有 DataReader' } });
    return { read: missing, request: missing, requestMany: async () => ({}), submit: missing };
  })(),
  flow: flowHost,
  sessionIdOf: () => null,
  sessionWorkspace: () => null,
  libInstallCommand: () => '',
  surface: anyStub('surface'),
  env: {},
  store: {
    for: (_unit, workspace) => moduleStore(workspace ?? ''),
    machine: () => moduleStore(''),
    scan: () => [],
  },
  longTasks: longTaskHost.host,
  longTaskRuns: () => new Map(),
  git: {
    origin: async () => ({ kind: 'no-origin' }),
    branch: async () => ({ kind: 'no-branch' }),
    head: async () => ({ kind: 'no-head' }),
  },
  libs: {
    load: async () => {
      throw new Error('smoke: libs 未装');
    },
  },
};
let mounted = {};
try {
  mounted = hostFaces[0]?.mount(hostDeps) ?? {};
} catch (error) {
  failures.push(`宿主面的 mount(deps) 抛了：${error.message}`);
}

const routes = mounted.routes ?? {};
const strays = Object.keys(routes).filter((key) => key !== UNIT_ID && !key.startsWith(`${UNIT_ID}/`));
check(`每条路由都住在自己那一格（${UNIT_ID} 或 ${UNIT_ID}/…）`, strays.length === 0, strays.join(', '));
const disposers = mounted.registerTools?.();
check('registerTools() 交得出一份清理函数清单（四把工具）', Array.isArray(disposers) && disposers.length === 4);
const toolNames = registeredTools.map((tool) => tool?.name);
check(
  '工具清单里有 queue / accept / ask / report 四把',
  Object.values(TOOLS).every((one) => toolNames.includes(one)),
  JSON.stringify(toolNames),
);

// ── 这个模块自己的故事：接单 → 提问 → 答 → 受阻 → 停 → 快筛 ────────────────
const exec = { agent: { session: { id: 's_smoke', header: { cwd: moduleDir } } } };
const toolOf = (name) => registeredTools.find((tool) => tool?.name === name);
const queueOf = async () => routes[QUEUE_ROUTE](new URLSearchParams({ path: moduleDir }));

const emptyRead = await toolOf(TOOLS.queue).execute({}, exec);
check(
  '只读工具在真会话里读得回来（空队列也回今天那行计数）',
  emptyRead?.ok === true && emptyRead.text.includes('今天：'),
  emptyRead?.text,
);

const accepted = await toolOf(TOOLS.accept).execute({ title: '修 SSO 登录', source: 'GitHub' }, exec);
check('接单工具建了一张在跑的工单', accepted?.ok === true && accepted.text.includes('修 SSO 登录'), accepted?.text);

let queue = await queueOf();
check(
  '卡片读到的队列里有一件在跑、还没有事等你拍板',
  queue?.ok === true && queue.view.running.length === 1 && queue.view.attention.length === 0,
  JSON.stringify(queue?.view),
);
const ticketId = queue.view.running[0].id;

const asked = await toolOf(TOOLS.ask).execute(
  {
    id: ticketId,
    question: '采用方案 A 还是 B？',
    options: [
      { value: 'a', label: '方案 A' },
      { value: 'b', label: '方案 B' },
    ],
  },
  exec,
);
check('提问把它挂成「等你拍板」', asked?.ok === true, asked?.text);

queue = await queueOf();
check(
  '卡片最上面那一行：来源 + 问句 + 两三个选项',
  queue?.view?.attention.length === 1 &&
    queue.view.attention[0].source === 'GitHub' &&
    queue.view.attention[0].question === '采用方案 A 还是 B？' &&
    queue.view.attention[0].options.length === 2,
  JSON.stringify(queue?.view?.attention),
);

const answerAction = (mounted.actions ?? []).find((one) => one.resource === ANSWER_RESOURCE);
check('动作通道里有「回答问题」的入口（卡片那颗钮走的就是它）', typeof answerAction?.handle === 'function');
const replied = answerAction?.handle({ path: moduleDir, id: ticketId, value: 'a' });
check(
  '点一个选项就把答案收回去、工单回到在跑',
  replied?.ok === true && replied.view.attention.length === 0 && replied.view.running.length === 1,
  JSON.stringify(replied?.error ?? replied?.view),
);

const blocked = await toolOf(TOOLS.report).execute({ id: ticketId, kind: 'blocked', note: '要等 CI 的凭据' }, exec);
check('报受阻能写进去', blocked?.ok === true, blocked?.text);
queue = await queueOf();
check(
  '报受阻自动变成「等你决定」，并给出继续 / 终止两个选项',
  queue?.view?.attention.length === 1 && queue.view.attention[0].options.length === 2,
  JSON.stringify(queue?.view?.attention),
);

const stopAction = (mounted.actions ?? []).find((one) => one.resource === STOP_RESOURCE);
check('动作通道里有「终止」的入口（确认后才走它）', typeof stopAction?.handle === 'function');
const stopped = stopAction?.handle({ path: moduleDir, id: ticketId });
check(
  '终止后它不再占在跑的位置，也不在等你',
  stopped?.ok === true && stopped.view.running.length === 0 && stopped.view.attention.length === 0,
  JSON.stringify(stopped?.error ?? stopped?.view),
);

const screened = await toolOf(TOOLS.report).execute({ kind: 'screened', screened: 128, ignored: 9 }, exec);
check('快筛只记计数，不建工单', screened?.ok === true, screened?.text);
queue = await queueOf();
check(
  '今天那行：快筛 128 · 忽略 9，队列是空的',
  queue?.view?.counters.screened === 128 && queue.view.counters.ignored === 9 && queue.view.blank === true,
  JSON.stringify(queue?.view?.counters),
);

// ── 审批：写工具要点头，只读工具只是看看 ──────────────────────────────────
const writeVerdict = mounted.needsApproval?.({ name: TOOLS.accept, arguments: { title: 'x' } });
check(
  '写工具需要批准，审批屏标题说清动作与对象',
  writeVerdict?.kind === 'ask' &&
    typeof writeVerdict?.headline?.zh === 'string' &&
    typeof writeVerdict?.headline?.en === 'string',
  JSON.stringify(writeVerdict),
);
const readVerdict = mounted.needsApproval?.({ name: TOOLS.queue, arguments: {} });
check('只读工具走直通（不问人）', readVerdict?.kind === 'read' || readVerdict?.kind === 'allow', JSON.stringify(readVerdict));

// ── 配置：按工作区存，默认安静的档 ────────────────────────────────────────
const prefsBefore = await routes[PREFS_ROUTE](new URLSearchParams({ path: moduleDir }));
check(
  '默认是「明确点名才接」、同时两件、三个来源全开',
  prefsBefore?.prefs?.mode === 'named' && prefsBefore?.prefs?.concurrency === 2 && prefsBefore?.prefs?.sources.length === 3,
  JSON.stringify(prefsBefore?.prefs),
);
const prefsWrote = mounted.prefs?.handle({ workspace: moduleDir, mode: 'infer', concurrency: 4 });
check(
  '改配置写得住（改成推断也接、同时四件）',
  prefsWrote?.ok === true && prefsWrote.prefs.mode === 'infer' && prefsWrote.prefs.concurrency === 4,
  JSON.stringify(prefsWrote),
);
const otherPrefs = await routes[PREFS_ROUTE](new URLSearchParams({ path: `${moduleDir}/src` }));
check(
  '另一个工作区没被带上（还是默认那档）',
  otherPrefs?.prefs?.mode === 'named' && otherPrefs?.prefs?.concurrency === 2,
  JSON.stringify(otherPrefs?.prefs),
);
const badPrefs = mounted.prefs?.handle({ workspace: moduleDir, mode: '乱写' });
check(
  '非法值回一句人话，不抛',
  badPrefs?.ok === false && badPrefs?.error?.code === 'prefs-invalid',
  JSON.stringify(badPrefs?.error),
);

// ── 这个模块自己的真读断言：改数据源时改 scripts/smoke.assert.mjs ──────────
const { assertModule } = await import('./smoke.assert.mjs');
await assertModule({ check, routes, mounted, UNIT_ID });

// ── 需求底稿在不在：这份骨架的"设计记录"住 DEVELOPING.md，别只留在对话里 ─────
//
// 只查**形状在不在**（那几节有没有被删掉），不查内容填得好不好 —— 内容由指引守，
// 判据硬管内容只会逼出"把占位符原样留着"这种应付。
const developing = readFileSync(new URL('../DEVELOPING.md', import.meta.url), 'utf8');
for (const section of ['## 需求底稿', '### 表 1 面板', '### 表 2 agent', '### 表 3 联动', '### 数据源探明记录']) {
  check(`DEVELOPING.md 里有「${section}」（需求与验收的落点）`, developing.includes(section));
}

console.log(`\n${failures.length === 0 ? '模块自检通过' : `${failures.length} 条没过`}`);
if (failures.length > 0) process.exit(1);
