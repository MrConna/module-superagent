import { describe, expect, it } from 'vitest';
import { queueStateOf, queueViewOf } from '../view';
import type { Ticket, TicketStore } from '../ticket';

const AT = '2026-12-02T05:00:00.000Z';

function ticket(overrides: Partial<Ticket>): Ticket {
  return {
    id: 'tk_1',
    title: '修 SSO',
    source: 'GitHub',
    status: 'running',
    createdAt: AT,
    updatedAt: AT,
    askedAt: '',
    question: null,
    answer: '',
    note: '',
    ...overrides,
  };
}

function store(tickets: readonly Ticket[], counters = { screened: 128, accepted: 6, ignored: 9, done: 4 }): TicketStore {
  return { tickets, counters: { day: '2026-12-02', ...counters } };
}

describe('queueViewOf', () => {
  it('只有等拍板与在跑进队列，别的状态不露面', () => {
    const view = queueViewOf(
      store([
        ticket({ id: 'a', status: 'attention', askedAt: '2026-12-02T05:00:00.000Z', question: { text: '走哪条？', options: [{ value: 'x', label: 'X' }] } }),
        ticket({ id: 'b', status: 'running' }),
        ticket({ id: 'c', status: 'done' }),
        ticket({ id: 'd', status: 'stopped' }),
        ticket({ id: 'e', status: 'attention' }),
      ]),
    );
    expect(view.attention.map((one) => one.id)).toEqual(['a']);
    expect(view.running.map((one) => one.id)).toEqual(['b']);
    expect(view.blank).toBe(false);
  });

  it('等拍板按问的先后排，在跑按接单先后排', () => {
    const view = queueViewOf(
      store([
        ticket({ id: 'late', status: 'attention', askedAt: '2026-12-02T07:00:00.000Z', question: { text: '后问', options: [] } }),
        ticket({ id: 'early', status: 'attention', askedAt: '2026-12-02T06:00:00.000Z', question: { text: '先问', options: [] } }),
        ticket({ id: 'later', status: 'running', createdAt: '2026-12-02T07:00:00.000Z' }),
        ticket({ id: 'sooner', status: 'running', createdAt: '2026-12-02T06:00:00.000Z' }),
      ]),
    );
    expect(view.attention.map((one) => one.id)).toEqual(['early', 'late']);
    expect(view.running.map((one) => one.id)).toEqual(['sooner', 'later']);
  });

  it('空队列标 blank 且计数照给', () => {
    const view = queueViewOf(store([]));
    expect(view.blank).toBe(true);
    expect(view.counters).toEqual({ screened: 128, accepted: 6, ignored: 9, done: 4 });
  });
});

describe('queueStateOf', () => {
  const view = queueViewOf(store([ticket({ status: 'running' })]));

  it('待机 / 加载 / 读不到', () => {
    expect(queueStateOf({ phase: 'idle', view: undefined, error: undefined })).toEqual({ kind: 'idle' });
    expect(queueStateOf({ phase: 'loading', view: undefined, error: undefined })).toEqual({ kind: 'loading' });
    expect(queueStateOf({ phase: 'error', view: undefined, error: { code: 'no-path', message: '没给路径' } })).toEqual({
      kind: 'error',
      detail: 'no-path: 没给路径',
    });
  });

  it('读到了就有队列；空队列单独一态', () => {
    expect(queueStateOf({ phase: 'ready', view, error: undefined })).toEqual({ kind: 'ready', view });
    expect(
      queueStateOf({ phase: 'ready', view: queueViewOf(store([])), error: undefined }),
    ).toMatchObject({ kind: 'empty' });
  });

  it('读到了但没有队列本体时按加载中显示，不写 0', () => {
    expect(queueStateOf({ phase: 'ready', view: undefined, error: undefined })).toEqual({ kind: 'loading' });
  });
});
