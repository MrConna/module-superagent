import type { ToolRegistry, UnitModuleFace } from '@dsh-workbench/core/contract';
import { defineUnitHostPlugin, factOfRoute, recordOf, writeApprovalOf } from '@dsh-workbench/shared/host';
import { DECLARED_TOOLS } from './declared-tools';
import { ANSWER_RESOURCE, QUEUE_ROUTE, STOP_RESOURCE } from './model/ticket';
import { PREFS_RESOURCE, PREFS_ROUTE, applyPrefs, prefsOf } from './model/prefs';
import { createQueue } from './host/store';
import { createTools } from './host/tools';
import { messages } from './messages';

const PLUGIN_ID = '@dsh-workbench/module-superagent';
const UNIT_ID = 'superagent';
const WRITE_TOOLS: readonly string[] = [DECLARED_TOOLS.accept.name, DECLARED_TOOLS.ask.name, DECLARED_TOOLS.report.name];

const DETAILS: Record<string, { readonly zh: string; readonly en: string }> = {
  [DECLARED_TOOLS.accept.name]: {
    zh: messages.zh['superagent.approval.detail.accept'],
    en: messages.en['superagent.approval.detail.accept'],
  },
  [DECLARED_TOOLS.ask.name]: {
    zh: messages.zh['superagent.approval.detail.ask'],
    en: messages.en['superagent.approval.detail.ask'],
  },
  [DECLARED_TOOLS.report.name]: {
    zh: messages.zh['superagent.approval.detail.report'],
    en: messages.en['superagent.approval.detail.report'],
  },
};

const DEFAULT_DETAIL = DETAILS[DECLARED_TOOLS.accept.name] ?? { zh: '', en: '' };

export type RouteHandler = (search: URLSearchParams) => Promise<unknown> | unknown;

const face: UnitModuleFace = {
  unit: UNIT_ID,
  mount: (deps) => {
    const queue = createQueue(deps);
    const storeAt = (workspace: string) => deps.store.for(UNIT_ID, workspace === '' ? null : workspace);

    return {
      routes: {
        [QUEUE_ROUTE]: (search: URLSearchParams) => {
          const path = search.get('path') ?? '';
          if (path === '') {
            return { ok: false, error: { code: 'no-path', message: '没告诉我要看哪个工作区的队列' } };
          }
          return { ok: true, view: queue.view(path) };
        },
        [PREFS_ROUTE]: (search: URLSearchParams) => ({
          ok: true,
          prefs: prefsOf(storeAt(search.get('workspace') ?? search.get('path') ?? '')),
        }),
      },
      prefs: {
        resource: PREFS_RESOURCE,
        handle: (payload: unknown) => {
          const body = recordOf(payload);
          const workspace = typeof body['workspace'] === 'string' ? body['workspace'] : '';
          if (workspace === '') {
            return { ok: false, error: { code: 'no-workspace', message: '没告诉我要存到哪个工作区' } };
          }
          try {
            return { ok: true, ...applyPrefs(storeAt(workspace), payload) };
          } catch (error) {
            return {
              ok: false,
              error: {
                code: 'prefs-invalid',
                message: error instanceof Error ? error.message : String(error),
              },
            };
          }
        },
      },
      registerTools: () => {
        const tools = deps.ctx.get<ToolRegistry>('tools');
        if (tools === undefined) {
          deps.logger?.warn?.(`[${UNIT_ID}] 外壳没有提供 tools 服务：这几把工具注册不进去`);
          return [];
        }
        return createTools(queue).map((tool) => tools.register(tool));
      },
      actions: [
        { resource: ANSWER_RESOURCE, handle: (payload: unknown) => handleAnswer(queue, payload) },
        { resource: STOP_RESOURCE, handle: (payload: unknown) => handleStop(queue, payload) },
      ],
      factsOf: (call: { readonly source: string }) => {
        if (WRITE_TOOLS.includes(call.source)) return [factOfRoute(QUEUE_ROUTE)];
        if (call.source === ANSWER_RESOURCE || call.source === STOP_RESOURCE) return [factOfRoute(QUEUE_ROUTE)];
        if (call.source === PREFS_RESOURCE) return [factOfRoute(PREFS_ROUTE)];
        if (call.source === DECLARED_TOOLS.queue.name) return [];
        return undefined;
      },
      ...writeApprovalOf({
        tools: WRITE_TOOLS,
        reason: '会往本模块自己的工单库里写一条',
        headline: {
          zh: messages.zh['superagent.approval.headline'],
          en: messages.en['superagent.approval.headline'],
        },
        detail: (call) => DETAILS[call.name ?? ''] ?? DEFAULT_DETAIL,
      }),
    };
  },
};

function workspaceOf(payload: unknown): string {
  const body = recordOf(payload);
  return typeof body['path'] === 'string' ? body['path'] : '';
}

function handleAnswer(queue: ReturnType<typeof createQueue>, payload: unknown): unknown {
  const workspace = workspaceOf(payload);
  if (workspace === '') {
    return { ok: false, error: { code: 'no-workspace', message: '先打开一个项目再答' } };
  }
  const answer = queue.answer(workspace, payload);
  if (!answer.ok) return { ok: false, error: { code: answer.code ?? 'answer-failed', message: answer.message ?? '' } };
  return { ok: true, view: answer.view };
}

function handleStop(queue: ReturnType<typeof createQueue>, payload: unknown): unknown {
  const workspace = workspaceOf(payload);
  if (workspace === '') {
    return { ok: false, error: { code: 'no-workspace', message: '先打开一个项目再停' } };
  }
  const answer = queue.stop(workspace, payload);
  if (!answer.ok) return { ok: false, error: { code: answer.code ?? 'stop-failed', message: answer.message ?? '' } };
  return { ok: true, view: answer.view };
}

const plugin = defineUnitHostPlugin({ name: PLUGIN_ID, unit: UNIT_ID, face });

export const name = plugin.name;

export const inject = plugin.inject;

export const apply = plugin.apply;
