import dayjs from 'dayjs';
export const UNIT_ID = 'superagent';
export const TICKET_FILE = 'tickets.json';
export const QUEUE_ROUTE = `${UNIT_ID}/queue`;
export const ANSWER_RESOURCE = `${UNIT_ID}-answer`;
export const STOP_RESOURCE = `${UNIT_ID}-stop`;
export const TICKET_LIMIT = 40;
export const TITLE_MAX = 80;
export const QUESTION_MAX = 120;
export const NOTE_MAX = 120;
export const OPTION_LIMIT = 3;

export type TicketStatus = 'running' | 'attention' | 'done' | 'stopped';
export type ReportKind = 'progress' | 'blocked' | 'done' | 'screened';
export const REPORT_KINDS: readonly ReportKind[] = ['progress', 'blocked', 'done', 'screened'];

export interface TicketOption {
  readonly value: string;
  readonly label: string;
}

export interface TicketQuestion {
  readonly text: string;
  readonly options: readonly TicketOption[];
}

export interface Ticket {
  readonly id: string;
  readonly title: string;
  readonly source: string;
  readonly status: TicketStatus;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly askedAt: string;
  readonly question: TicketQuestion | null;
  readonly answer: string;
  readonly note: string;
}

export interface Counters {
  readonly day: string;
  readonly screened: number;
  readonly accepted: number;
  readonly ignored: number;
  readonly done: number;
}

export interface TicketStore {
  readonly tickets: readonly Ticket[];
  readonly counters: Counters;
}

const STATUSES: readonly string[] = ['running', 'attention', 'done', 'stopped'];

function recordOf(value: unknown): Record<string, unknown> {
  return typeof value === 'object' && value !== null ? (value as Record<string, unknown>) : {};
}

function textOf(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

function countOf(value: unknown): number {
  const parsed = typeof value === 'number' ? value : Number.NaN;
  return Number.isInteger(parsed) && parsed > 0 ? parsed : 0;
}

function optionOf(raw: unknown): TicketOption | undefined {
  const value = recordOf(raw);
  const option = textOf(value['value']).trim();
  const label = textOf(value['label']).trim();
  if (option === '' || label === '') return undefined;
  return { value: option, label };
}

function collectOptions(raw: unknown): TicketOption[] {
  const list = Array.isArray(raw) ? raw : [];
  const options: TicketOption[] = [];
  for (const one of list) {
    const option = optionOf(one);
    if (option !== undefined) options.push(option);
    if (options.length >= OPTION_LIMIT) break;
  }
  return options;
}

function questionOf(raw: unknown): TicketQuestion | null {
  const value = recordOf(raw);
  const text = textOf(value['text']).trim();
  const options = collectOptions(value['options']);
  if (text === '' || options.length === 0) return null;
  return { text, options };
}

function ticketOf(raw: unknown): Ticket | undefined {
  const value = recordOf(raw);
  const id = textOf(value['id']);
  const title = textOf(value['title']).trim();
  const status = textOf(value['status']);
  const createdAt = textOf(value['createdAt']);
  if (id === '' || title === '' || createdAt === '') return undefined;
  if (!STATUSES.includes(status)) return undefined;
  return {
    id,
    title,
    source: textOf(value['source']).trim(),
    status: status as TicketStatus,
    createdAt,
    updatedAt: textOf(value['updatedAt']) || createdAt,
    askedAt: textOf(value['askedAt']),
    question: questionOf(value['question']),
    answer: textOf(value['answer']).trim(),
    note: textOf(value['note']).trim(),
  };
}

export function dayOf(at: string): string {
  const parsed = dayjs(at);
  if (!parsed.isValid()) return '';
  return parsed.format('YYYY-MM-DD');
}

export function storeOf(raw: unknown): TicketStore {
  const value = recordOf(raw);
  const list = Array.isArray(value['tickets']) ? value['tickets'] : [];
  const tickets: Ticket[] = [];
  for (const one of list) {
    const ticket = ticketOf(one);
    if (ticket !== undefined) tickets.push(ticket);
    if (tickets.length >= TICKET_LIMIT) break;
  }
  const counters = recordOf(value['counters']);
  return {
    tickets,
    counters: {
      day: textOf(counters['day']),
      screened: countOf(counters['screened']),
      accepted: countOf(counters['accepted']),
      ignored: countOf(counters['ignored']),
      done: countOf(counters['done']),
    },
  };
}

export function problemOfTitle(raw: unknown): string | undefined {
  if (typeof raw !== 'string') return '工单要有一个标题';
  const title = raw.trim();
  if (title === '') return '标题还是空的：写清楚要做的是哪件事';
  const length = [...title].length;
  return length > TITLE_MAX ? `标题最多 ${String(TITLE_MAX)} 字，这条有 ${String(length)} 字` : undefined;
}

export function problemOfText(raw: unknown, max: number, noun: string): string | undefined {
  if (typeof raw !== 'string') return `${noun}要是一句话`;
  const text = raw.trim();
  if (text === '') return `${noun}还是空的`;
  const length = [...text].length;
  return length > max ? `${noun}最多 ${String(max)} 字，这条有 ${String(length)} 字` : undefined;
}

export function problemOfOptions(raw: unknown): string | undefined {
  const list = Array.isArray(raw) ? raw : [];
  const options = list.map((one) => optionOf(one)).filter((one): one is TicketOption => one !== undefined);
  if (options.length < 2) return '至少给两个选项：只给一个就变成通知了';
  if (options.length > OPTION_LIMIT) return `最多 ${String(OPTION_LIMIT)} 个选项`;
  return undefined;
}

export function optionsOf(raw: unknown): TicketOption[] {
  return collectOptions(raw);
}
