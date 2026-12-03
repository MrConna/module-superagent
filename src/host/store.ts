import { randomUUID } from 'node:crypto';
import type { UnitMountDeps } from '@dsh-workbench/core/contract';
import { recordOf, textOf } from '@dsh-workbench/shared/host';
import { queueViewOf, type QueueView } from '../model/view';
import {
  NOTE_MAX,
  OPTION_LIMIT,
  QUESTION_MAX,
  REPORT_KINDS,
  TICKET_FILE,
  UNIT_ID,
  optionsOf,
  problemOfOptions,
  problemOfText,
  problemOfTitle,
  storeOf,
  type ReportKind,
  type Ticket,
  type TicketStore,
} from '../model/ticket';
import { acceptedOf, answeredOf, askedOf, reportedOf, screenedOf, stoppedOf, type ChangeResult } from '../model/change';

export interface Answer {
  readonly ok: boolean;
  readonly text?: string;
  readonly code?: string;
  readonly message?: string;
  readonly ticket?: Ticket;
  readonly view?: QueueView;
}

export interface Queue {
  read(workspace: string): TicketStore;
  view(workspace: string): QueueView;
  accept(workspace: string, payload: unknown): Answer;
  ask(workspace: string, payload: unknown): Answer;
  report(workspace: string, payload: unknown): Answer;
  answer(workspace: string, payload: unknown): Answer;
  stop(workspace: string, payload: unknown): Answer;
}

function failed(code: string, message: string): Answer {
  return { ok: false, code, message, text: message };
}

export function createQueue(deps: UnitMountDeps): Queue {
  const storeAt = (workspace: string) => deps.store.for(UNIT_ID, workspace);
  const read = (workspace: string): TicketStore => storeOf(storeAt(workspace).read(TICKET_FILE));

  const commit = (workspace: string, result: ChangeResult, text: string): Answer => {
    if (!result.ok) return failed(result.code, result.message);
    storeAt(workspace).write(TICKET_FILE, result.store);
    return {
      ok: true,
      text,
      view: queueViewOf(result.store),
      ...(result.ticket === undefined ? {} : { ticket: result.ticket }),
    };
  };

  return {
    read,
    view: (workspace: string) => queueViewOf(read(workspace)),

    accept(workspace: string, payload: unknown): Answer {
      const body = recordOf(payload);
      const problem = problemOfTitle(body['title']);
      if (problem !== undefined) return failed('ticket-invalid', problem);
      const title = String(body['title']).trim();
      const result = acceptedOf(read(workspace), {
        id: `tk_${randomUUID().slice(0, 8)}`,
        title,
        source: textOf(body['source']).trim() || '本工作区',
        at: new Date().toISOString(),
      });
      return commit(workspace, result, `接下了：${title}`);
    },

    ask(workspace: string, payload: unknown): Answer {
      const body = recordOf(payload);
      const problem =
        problemOfText(body['question'], QUESTION_MAX, '问题') ?? problemOfOptions(body['options']);
      if (problem !== undefined) return failed('ticket-invalid', problem);
      const options = optionsOf(body['options']).slice(0, OPTION_LIMIT);
      const result = askedOf(read(workspace), {
        id: textOf(body['id']),
        at: new Date().toISOString(),
        question: { text: String(body['question']).trim(), options },
      });
      return commit(workspace, result, '问上了：这件事等拍板');
    },

    report(workspace: string, payload: unknown): Answer {
      const body = recordOf(payload);
      const kind = REPORT_KINDS.find((one) => one === body['kind']) as ReportKind | undefined;
      if (kind === undefined) return failed('ticket-invalid', `报告类型只认 ${REPORT_KINDS.join(' / ')}`);
      const at = new Date().toISOString();
      if (kind === 'screened') {
        const result = screenedOf(read(workspace), {
          at,
          screened: Number(body['screened'] ?? 0) || 0,
          ignored: Number(body['ignored'] ?? 0) || 0,
        });
        return commit(workspace, result, '记下了这一轮快筛');
      }
      const note = textOf(body['note']).trim();
      const problem = kind === 'progress' ? undefined : problemOfText(note, NOTE_MAX, '说明');
      if (problem !== undefined) return failed('ticket-invalid', problem);
      const result = reportedOf(read(workspace), { id: textOf(body['id']), at, kind, note });
      const said = kind === 'done' ? '报了完成' : kind === 'blocked' ? '报了受阻，等你看' : '报了进展';
      return commit(workspace, result, said);
    },

    answer(workspace: string, payload: unknown): Answer {
      const body = recordOf(payload);
      const result = answeredOf(read(workspace), {
        id: textOf(body['id']),
        at: new Date().toISOString(),
        value: textOf(body['value']),
      });
      return commit(workspace, result, '答好了');
    },

    stop(workspace: string, payload: unknown): Answer {
      const body = recordOf(payload);
      const result = stoppedOf(read(workspace), { id: textOf(body['id']), at: new Date().toISOString() });
      return commit(workspace, result, '停掉了');
    },
  };
}
