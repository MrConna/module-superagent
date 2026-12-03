import type { ToolDefinition, ToolRunContext } from '@dsh-workbench/core/contract';
import { TEXT_OUTPUT, recordOf, sessionWorkspace } from '@dsh-workbench/shared/host';
import { DECLARED_TOOLS } from '../declared-tools';
import type { QueueView } from '../model/view';
import type { Answer, Queue } from './store';

const NO_WORKSPACE = '这个会话没有工作区：先打开一个项目再看队列。';

type ToolAnswer = { readonly ok: boolean; readonly text: string };

function run(queue: Queue, call: (workspace: string, raw: unknown) => Answer) {
  return async (raw: unknown, exec: ToolRunContext): Promise<ToolAnswer> => {
    const workspace = sessionWorkspace(exec);
    if (workspace === null || workspace === '') return { ok: false, text: NO_WORKSPACE };
    const answer = call(workspace, raw);
    return { ok: answer.ok, text: answer.text ?? '' };
  };
}

export function viewText(view: QueueView): string {
  const lines: string[] = [];
  for (const one of view.attention) {
    lines.push(`等你：${one.title}（${one.source}，${one.id}）— ${one.question}`);
  }
  for (const one of view.running) {
    lines.push(`在跑：${one.title}（${one.id}）${one.note === '' ? '' : ` — ${one.note}`}`);
  }
  const counters = view.counters;
  lines.push(
    `今天：快筛 ${String(counters.screened)} · 接单 ${String(counters.accepted)} · 忽略 ${String(counters.ignored)} · 完成 ${String(counters.done)}`,
  );
  return lines.join('\n');
}

export function createTools(queue: Queue): ToolDefinition[] {
  const queueTool: ToolDefinition = {
    name: DECLARED_TOOLS.queue.name,
    description: '看 SuperAgent 队列：等你拍板的问题、在跑的工单、今天的计数。只读。',
    parameters: { type: 'object', properties: {}, additionalProperties: false },
    output: TEXT_OUTPUT,
    async execute(_raw, exec) {
      const workspace = sessionWorkspace(exec);
      if (workspace === null || workspace === '') return { ok: false, text: NO_WORKSPACE };
      return { ok: true, text: viewText(queue.view(workspace)) };
    },
  };

  const acceptTool: ToolDefinition = {
    name: DECLARED_TOOLS.accept.name,
    description: '接下一件事：建一张在跑的工单。只写本模块自己的工单库。',
    parameters: {
      type: 'object',
      properties: {
        title: { type: 'string', description: '这件事一句话叫什么（80 字以内）。' },
        source: { type: 'string', description: '从哪来的：GitHub / 飞书 / 本工作区。' },
      },
      required: ['title'],
      additionalProperties: false,
    },
    output: TEXT_OUTPUT,
    execute: run(queue, (workspace, raw) => queue.accept(workspace, recordOf(raw))),
  };

  const askTool: ToolDefinition = {
    name: DECLARED_TOOLS.ask.name,
    description: '把一件事挂成「等你拍板」：一次只问一个问题，给两三个选项。',
    parameters: {
      type: 'object',
      properties: {
        id: { type: 'string', description: '工单 id（先看一眼队列）。' },
        question: { type: 'string', description: '要人决定的那一句话（120 字以内）。' },
        options: {
          type: 'array',
          description: '两三个选项。',
          items: {
            type: 'object',
            properties: {
              value: { type: 'string', description: '回给工具的值。' },
              label: { type: 'string', description: '按钮上的字。' },
            },
            required: ['value', 'label'],
            additionalProperties: false,
          },
        },
      },
      required: ['id', 'question', 'options'],
      additionalProperties: false,
    },
    output: TEXT_OUTPUT,
    execute: run(queue, (workspace, raw) => queue.ask(workspace, recordOf(raw))),
  };

  const reportTool: ToolDefinition = {
    name: DECLARED_TOOLS.report.name,
    description:
      '报进展 / 报受阻 / 报完成 / 记一轮快筛（kind 取 progress、blocked、done、screened）。只写本模块自己的工单库。',
    parameters: {
      type: 'object',
      properties: {
        id: { type: 'string', description: '工单 id；kind=screened 时不用给。' },
        kind: { type: 'string', description: 'progress / blocked / done / screened。' },
        note: { type: 'string', description: '一句话说明（120 字以内）。' },
        screened: { type: 'number', description: 'kind=screened：这一轮快筛了几条。' },
        ignored: { type: 'number', description: 'kind=screened：其中忽略了几条。' },
      },
      required: ['kind'],
      additionalProperties: false,
    },
    output: TEXT_OUTPUT,
    execute: run(queue, (workspace, raw) => queue.report(workspace, recordOf(raw))),
  };

  return [queueTool, acceptTool, askTool, reportTool];
}
