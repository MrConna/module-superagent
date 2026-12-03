import type { TicketOption, TicketStore } from './ticket';

export interface AttentionItem {
  readonly id: string;
  readonly title: string;
  readonly source: string;
  readonly question: string;
  readonly options: readonly TicketOption[];
  readonly askedAt: string;
}

export interface RunningItem {
  readonly id: string;
  readonly title: string;
  readonly source: string;
  readonly note: string;
  readonly startedAt: string;
}

export interface QueueCounters {
  readonly screened: number;
  readonly accepted: number;
  readonly ignored: number;
  readonly done: number;
}

export interface QueueView {
  readonly attention: readonly AttentionItem[];
  readonly running: readonly RunningItem[];
  readonly counters: QueueCounters;
  readonly blank: boolean;
}

export interface Failure {
  readonly code: string;
  readonly message: string;
}

export type QueueState =
  | { readonly kind: 'idle' }
  | { readonly kind: 'loading' }
  | { readonly kind: 'ready'; readonly view: QueueView }
  | { readonly kind: 'empty'; readonly view: QueueView }
  | { readonly kind: 'error'; readonly detail: string };

export interface QueueInput {
  readonly phase: 'idle' | 'loading' | 'ready' | 'error';
  readonly view: QueueView | undefined;
  readonly error: Failure | undefined;
}

function askedOf(value: string): number {
  const ms = new Date(value).getTime();
  return Number.isNaN(ms) ? Number.MAX_SAFE_INTEGER : ms;
}

export function queueViewOf(store: TicketStore): QueueView {
  const attention: AttentionItem[] = [];
  const running: RunningItem[] = [];
  for (const ticket of store.tickets) {
    if (ticket.status === 'attention' && ticket.question !== null) {
      attention.push({
        id: ticket.id,
        title: ticket.title,
        source: ticket.source,
        question: ticket.question.text,
        options: ticket.question.options,
        askedAt: ticket.askedAt,
      });
    }
    if (ticket.status === 'running') {
      running.push({
        id: ticket.id,
        title: ticket.title,
        source: ticket.source,
        note: ticket.note,
        startedAt: ticket.createdAt,
      });
    }
  }
  attention.sort((left, right) => askedOf(left.askedAt) - askedOf(right.askedAt));
  running.sort((left, right) => askedOf(left.startedAt) - askedOf(right.startedAt));
  return {
    attention,
    running,
    counters: {
      screened: store.counters.screened,
      accepted: store.counters.accepted,
      ignored: store.counters.ignored,
      done: store.counters.done,
    },
    blank: attention.length === 0 && running.length === 0,
  };
}

export function queueStateOf(input: QueueInput): QueueState {
  if (input.phase === 'idle') return { kind: 'idle' };
  if (input.phase === 'error') {
    const error = input.error;
    return { kind: 'error', detail: error === undefined ? '' : `${error.code}: ${error.message}` };
  }
  const view = input.view;
  if (view === undefined) return { kind: 'loading' };
  return view.blank ? { kind: 'empty', view } : { kind: 'ready', view };
}
