import {
  TICKET_LIMIT,
  dayOf,
  problemOfText,
  NOTE_MAX,
  type Counters,
  type ReportKind,
  type Ticket,
  type TicketQuestion,
  type TicketStore,
} from './ticket';

export type ChangeResult =
  | { readonly ok: true; readonly store: TicketStore; readonly ticket?: Ticket }
  | { readonly ok: false; readonly code: string; readonly message: string };

export interface AcceptInput {
  readonly id: string;
  readonly title: string;
  readonly source: string;
  readonly at: string;
}

export interface AskInput {
  readonly id: string;
  readonly at: string;
  readonly question: TicketQuestion;
}

export interface AnswerInput {
  readonly id: string;
  readonly at: string;
  readonly value: string;
}

export interface ReportInput {
  readonly id: string;
  readonly at: string;
  readonly kind: ReportKind;
  readonly note: string;
}

export interface ScreenInput {
  readonly at: string;
  readonly screened: number;
  readonly ignored: number;
}

function failed(code: string, message: string): ChangeResult {
  return { ok: false, code, message };
}

export function countersToday(counters: Counters, at: string): Counters {
  const day = dayOf(at);
  if (day === '' || day === counters.day) return counters;
  return { day, screened: 0, accepted: 0, ignored: 0, done: 0 };
}

function withCounters(store: TicketStore, counters: Counters): TicketStore {
  return { tickets: store.tickets, counters };
}

function putTicket(store: TicketStore, ticket: Ticket): TicketStore {
  const tickets = store.tickets.filter((one) => one.id !== ticket.id);
  return { tickets: [ticket, ...tickets].slice(0, TICKET_LIMIT), counters: store.counters };
}

export function findTicket(store: TicketStore, id: string): Ticket | undefined {
  return store.tickets.find((one) => one.id === id);
}

export function acceptedOf(store: TicketStore, input: AcceptInput): ChangeResult {
  const ticket: Ticket = {
    id: input.id,
    title: input.title,
    source: input.source,
    status: 'running',
    createdAt: input.at,
    updatedAt: input.at,
    askedAt: '',
    question: null,
    answer: '',
    note: '',
  };
  const counters = countersToday(store.counters, input.at);
  const next = { ...counters, accepted: counters.accepted + 1 };
  return { ok: true, ticket, store: putTicket(withCounters(store, next), ticket) };
}

export function askedOf(store: TicketStore, input: AskInput): ChangeResult {
  const ticket = findTicket(store, input.id);
  if (ticket === undefined) return failed('no-ticket', '这张工单不在了：先看一眼队列再问');
  const next: Ticket = {
    ...ticket,
    status: 'attention',
    question: input.question,
    askedAt: input.at,
    updatedAt: input.at,
  };
  return { ok: true, ticket: next, store: putTicket(store, next) };
}

export function answeredOf(store: TicketStore, input: AnswerInput): ChangeResult {
  const ticket = findTicket(store, input.id);
  if (ticket === undefined) return failed('no-ticket', '这张工单不在了：刷新一下再答');
  const option = ticket.question?.options.find((one) => one.value === input.value);
  if (option === undefined) return failed('no-option', '这个问题没有这个选项');
  if (option.value === 'stop') {
    const stopped: Ticket = { ...ticket, status: 'stopped', question: null, answer: '', updatedAt: input.at };
    return { ok: true, ticket: stopped, store: putTicket(store, stopped) };
  }
  const resumed: Ticket = { ...ticket, status: 'running', question: null, answer: option.label, updatedAt: input.at };
  return { ok: true, ticket: resumed, store: putTicket(store, resumed) };
}

export function reportedOf(store: TicketStore, input: ReportInput): ChangeResult {
  const ticket = findTicket(store, input.id);
  if (ticket === undefined) return failed('no-ticket', '这张工单不在了：先看一眼队列再报');
  const counterBase = countersToday(store.counters, input.at);
  if (input.kind === 'done') {
    const done: Ticket = { ...ticket, status: 'done', note: input.note, question: null, updatedAt: input.at };
    const counters = { ...counterBase, done: counterBase.done + 1 };
    return { ok: true, ticket: done, store: putTicket(withCounters(store, counters), done) };
  }
  if (input.kind === 'blocked') {
    const blocked: Ticket = {
      ...ticket,
      status: 'attention',
      note: input.note,
      askedAt: input.at,
      updatedAt: input.at,
      question: {
        text: input.note,
        options: [
          { value: 'resume', label: '继续' },
          { value: 'stop', label: '终止' },
        ],
      },
    };
    return { ok: true, ticket: blocked, store: putTicket(store, blocked) };
  }
  const progress: Ticket = { ...ticket, status: 'running', note: input.note, updatedAt: input.at };
  return { ok: true, ticket: progress, store: putTicket(store, progress) };
}

export function screenedOf(store: TicketStore, input: ScreenInput): ChangeResult {
  const counters = countersToday(store.counters, input.at);
  const next: Counters = {
    ...counters,
    screened: counters.screened + input.screened,
    ignored: counters.ignored + input.ignored,
  };
  return { ok: true, store: withCounters(store, next) };
}

export function stoppedOf(store: TicketStore, input: { readonly id: string; readonly at: string }): ChangeResult {
  const ticket = findTicket(store, input.id);
  if (ticket === undefined) return failed('no-ticket', '这张工单不在了');
  const stopped: Ticket = { ...ticket, status: 'stopped', question: null, answer: '', updatedAt: input.at };
  return { ok: true, ticket: stopped, store: putTicket(store, stopped) };
}

export function problemOfNote(raw: unknown): string | undefined {
  if (raw === undefined || raw === null) return undefined;
  return problemOfText(raw, NOTE_MAX, '进展');
}
