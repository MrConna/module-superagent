import { describe, expect, it, vi } from 'vitest';
import type { UnitMountDeps, UnitModuleFace } from '@dsh-workbench/core/contract';
import { DECLARED_TOOLS } from '../declared-tools';
import { QUEUE_ROUTE } from '../model/ticket';
import { PREFS_ROUTE } from '../model/prefs';

type AnyRecord = Record<string, unknown>;
type ApprovalCall = { readonly name?: string };
type ApprovalVerdict = { readonly kind: string; readonly headline?: { zh: string; en: string } };

const kitStub = {
  hooks: {
    useApiResource: () => ({ phase: 'ready', value: undefined, error: undefined }),
    useHostWrite: () => ({ busy: false, failed: null, send: async () => ({ ok: true }) }),
  },
  components: new Proxy({}, { get: () => (props: AnyRecord) => (props['children'] as unknown) ?? null }),
  api: {},
  lib: { relativeTimeAgo: () => '12 分钟前' },
} as AnyRecord;

vi.mock('@dsh-workbench/core/client', () => ({ kit: kitStub }));

vi.mock('react', () => {
  const createElement = (type: unknown, props: unknown, ...children: unknown[]) => ({
    type,
    props: { ...(props as Record<string, unknown> | null), children },
  });
  const useState = <T,>(initial: T) => [typeof initial === 'function' ? (initial as () => T)() : initial, () => undefined] as const;
  return { createElement, useState, default: { createElement, useState } };
});
vi.mock('@deepseek-ai/dsh-client-ui-primitives', () => ({
  Button: (props: AnyRecord) => (props['children'] as unknown) ?? null,
}));

function harness() {
  const memory = new Map<string, Map<string, unknown>>();
  const registered: AnyRecord[] = [];
  const hostBox: { face?: UnitModuleFace } = {};
  const clientBox: { face?: AnyRecord } = {};
  const deps = {
    manifest: { unit: 'superagent' },
    ctx: {
      get: (name: string) =>
        name === 'tools'
          ? {
              register: (tool: AnyRecord) => {
                registered.push(tool);
                return () => undefined;
              },
            }
          : undefined,
      effect: (run: () => void) => { run(); return () => undefined; },
      logger: { warn: vi.fn() },
    },
    logger: { info: vi.fn(), warn: vi.fn() },
    store: {
      for: (unit: string, workspace: string | null) => {
        const key = `${unit}|${workspace ?? ''}`;
        const files = memory.get(key) ?? new Map<string, unknown>();
        memory.set(key, files);
        return {
          read: (name: string) => files.get(name) ?? null,
          write: (name: string, value: unknown) => files.set(name, value),
          remove: (name: string) => files.delete(name),
          list: () => [...files.keys()],
          dir: key,
        };
      },
      machine: () => {
        throw new Error('machine 不该被调用');
      },
      scan: () => [],
    },
    sessionIdOf: () => 's_1',
    sessionWorkspace: () => '/work/demo',
  } as unknown as UnitMountDeps;
  return { memory, registered, hostBox, clientBox, deps };
}

async function mounted() {
  const box = harness();
  const host = await import('../host');
  host.apply({
    get: (name: string) =>
      name === 'workbenchUnits'
        ? {
            register: (face: UnitModuleFace) => {
              box.hostBox.face = face;
              return () => undefined;
            },
          }
        : undefined,
    effect: (run: () => void) => { run(); return () => undefined; },
    logger: { warn: vi.fn() },
  } as never);
  const face = box.hostBox.face;
  if (face === undefined) throw new Error('宿主面没有注册进来');
  const result = face.mount(box.deps);
  const client = await import('../client');
  client.apply({
    get: () => ({
      registerUnit: (unitFace: AnyRecord) => {
        box.clientBox.face = unitFace;
        return () => undefined;
      },
    }),
    effect: (run: () => void) => { run(); return () => undefined; },
  } as never);
  return { ...box, result, host, client };
}

describe('清单与注册', () => {
  it('插件名是包名，两侧都只注入 workbenchUnits', async () => {
    const { host, client } = await mounted();
    expect(host.name).toBe('@dsh-workbench/module-superagent');
    expect([...host.inject]).toEqual(['workbenchUnits']);
    expect([...client.inject]).toEqual(['workbenchUnits']);
  });

  it('路由挂队列与偏好两条', async () => {
    const { result } = await mounted();
    expect(Object.keys(result.routes).sort()).toEqual([PREFS_ROUTE, QUEUE_ROUTE].sort());
  });

  it('工具名与清单声明一字不差', async () => {
    const { result, registered } = await mounted();
    result.registerTools();
    expect(registered.map((one) => one['name'])).toEqual([
      DECLARED_TOOLS.queue.name,
      DECLARED_TOOLS.accept.name,
      DECLARED_TOOLS.ask.name,
      DECLARED_TOOLS.report.name,
    ]);
  });
});

describe('工具读写', () => {
  it('只读工具不写盘，接单工具写进 tickets.json', async () => {
    const { result, registered, memory } = await mounted();
    result.registerTools();
    const queue = registered.find((one) => one['name'] === DECLARED_TOOLS.queue.name) as AnyRecord;
    const accept = registered.find((one) => one['name'] === DECLARED_TOOLS.accept.name) as AnyRecord;
    const exec = { agent: { session: { id: 's_1', header: { cwd: '/work/demo' } } } };
    expect(memory.get(`superagent|/work/demo`)?.get('tickets.json')).toBeUndefined();
    await (queue['execute'] as (raw: unknown, exec: unknown) => Promise<{ text: string }>)({}, exec);
    expect(memory.get(`superagent|/work/demo`)?.get('tickets.json')).toBeUndefined();
    const answer = (await (accept['execute'] as (raw: unknown, exec: unknown) => Promise<{ ok: boolean; text: string }>)(
      { title: '修 SSO', source: 'GitHub' },
      exec,
    )) as { ok: boolean; text: string };
    expect(answer.ok).toBe(true);
    expect(answer.text).toContain('修 SSO');
    const stored = memory.get(`superagent|/work/demo`)?.get('tickets.json') as { tickets: unknown[] };
    expect(stored.tickets).toHaveLength(1);
  });

  it('审批：三把写工具要点头，只读工具只是看看', async () => {
    const { result } = await mounted();
    const call = (name: string): ApprovalCall => ({ name });
    const verdictOf = (name: string): ApprovalVerdict | undefined => result.needsApproval?.(call(name));
    expect(verdictOf(DECLARED_TOOLS.queue.name)).toEqual({ kind: 'read' });
    for (const name of [DECLARED_TOOLS.accept.name, DECLARED_TOOLS.ask.name, DECLARED_TOOLS.report.name]) {
      const verdict = verdictOf(name);
      expect(verdict?.kind).toBe('ask');
      const headline = (verdict as { headline?: { zh: string; en: string } }).headline;
      expect(headline?.zh).toBe('记一条工单');
      expect(typeof headline?.en).toBe('string');
    }
  });

  it('事实：写工具改动队列，偏好改动偏好', async () => {
    const { result } = await mounted();
    expect(result.factsOf?.({ source: DECLARED_TOOLS.accept.name, args: {}, result: {} })).toEqual([QUEUE_ROUTE]);
    expect(result.factsOf?.({ source: 'superagent-answer', args: {}, result: {} })).toEqual([QUEUE_ROUTE]);
    expect(result.factsOf?.({ source: 'superagent', args: {}, result: {} })).toEqual([PREFS_ROUTE]);
  });

  it('偏好写入只改给到的那一项，非法值回错误而不抛', async () => {
    const { result } = await mounted();
    const handle = result.prefs?.handle;
    const written = handle?.({ workspace: '/work/demo', mode: 'infer' }) as { ok: boolean; prefs: { mode: string } };
    expect(written.ok).toBe(true);
    expect(written.prefs.mode).toBe('infer');
    const broken = handle?.({ workspace: '/work/demo', mode: '乱写' }) as { ok: boolean; error: { code: string } };
    expect(broken.ok).toBe(false);
    expect(broken.error.code).toBe('prefs-invalid');
  });
});

describe('卡片与审批屏', () => {
  it('八种工作台输入都不崩', async () => {
    const { clientBox } = await mounted();
    const face = clientBox.face as AnyRecord;
    const card = face['card'] as (props: AnyRecord) => unknown;
    const worlds = [{}, { current: {} }, { current: { workspace: {} } }, { current: { workspace: { path: '' } } }, { current: { workspace: { path: '/w' } } }];
    for (const world of worlds) {
      expect(() => card({ world, refreshToken: 0, onRefresh: () => undefined, t: (key: string) => key })).not.toThrow();
    }
  });

  it('审批屏给出对象、变更、落点与影响', async () => {
    const { clientBox } = await mounted();
    const approval = (clientBox.face as AnyRecord)['approval'] as AnyRecord;
    expect(approval['tools']).toEqual([DECLARED_TOOLS.accept.name, DECLARED_TOOLS.ask.name, DECLARED_TOOLS.report.name]);
    const plan = (approval['plan'] as (input: AnyRecord, t: (key: string) => string) => AnyRecord)(
      { args: { title: '修 SSO 的报错' } },
      (key: string) => key,
    );
    expect(Object.keys(plan)).toEqual(expect.arrayContaining(['object', 'objectLabel', 'change', 'target', 'impact']));
    expect(plan['extra']).toEqual([{ label: 'superagent.approval.extraLabel', value: '修 SSO 的报错' }]);
  });

  it('中英文案键一一对应', async () => {
    const { client } = await mounted();
    const messages = (client as unknown as { messages?: { zh: AnyRecord; en: AnyRecord } }).messages;
    const bundle = messages ?? (clientBoxMessages as unknown as { zh: AnyRecord; en: AnyRecord });
    expect(Object.keys(bundle.zh).sort()).toEqual(Object.keys(bundle.en).sort());
  });
});

const clientBoxMessages = (await import('../messages')).messages;


