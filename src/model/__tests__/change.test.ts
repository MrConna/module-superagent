import { describe, expect, it } from 'vitest';
import {
  acceptedOf,
  answeredOf,
  askedOf,
  countersToday,
  findTicket,
  reportedOf,
  screenedOf,
  stoppedOf,
} from '../change';
import type { TicketStore } from '../ticket';

const AT = '2026-12-02T05:00:00.000Z';
const LATER = '2026-12-02T06:00:00.000Z';
const NEXT_DAY = '2026-12-03T05:00:00.000Z';

const EMPTY: TicketStore = { tickets: [], counters: { day: '', screened: 0, accepted: 0, ignored: 0, done: 0 } };

function accepted(store: TicketStore = EMPTY, id = 'tk_1'): TicketStore {
  const result = acceptedOf(store, { id, title: '修 SSO', source: 'GitHub', at: AT });
  if (!result.ok) throw new Error(result.message);
  return result.store;
}

describe('acceptedOf', () => {
  it('建一张在跑的工单并让今日接单 +1', () => {
    const store = accepted();
    const ticket = findTicket(store, 'tk_1');
    expect(ticket?.status).toBe('running');
    expect(ticket?.title).toBe('修 SSO');
    expect(store.counters.accepted).toBe(1);
    expect(store.counters.day).toBe('2026-12-02');
  });
});

describe('askedOf', () => {
  it('挂成等拍板并记下问句与时间', () => {
    const result = askedOf(accepted(), {
      id: 'tk_1',
      at: LATER,
      question: { text: '走哪条？', options: [{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }] },
    });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const ticket = findTicket(result.store, 'tk_1');
    expect(ticket?.status).toBe('attention');
    expect(ticket?.askedAt).toBe(LATER);
    expect(ticket?.question?.options).toHaveLength(2);
  });

  it('工单不存在时给错误码', () => {
    const result = askedOf(EMPTY, { id: 'tk_none', at: AT, question: { text: '问', options: [] } });
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.code).toBe('no-ticket');
  });
});

describe('answeredOf', () => {
  const asked = (): TicketStore => {
    const result = askedOf(accepted(), {
      id: 'tk_1',
      at: LATER,
      question: { text: '走哪条？', options: [{ value: 'a', label: '方案 A' }, { value: 'stop', label: '终止' }] },
    });
    if (!result.ok) throw new Error(result.message);
    return result.store;
  };

  it('点普通选项：回到在跑，记下答案', () => {
    const result = answeredOf(asked(), { id: 'tk_1', at: LATER, value: 'a' });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const ticket = findTicket(result.store, 'tk_1');
    expect(ticket?.status).toBe('running');
    expect(ticket?.answer).toBe('方案 A');
    expect(ticket?.question).toBeNull();
  });

  it('点终止：状态变 stopped', () => {
    const result = answeredOf(asked(), { id: 'tk_1', at: LATER, value: 'stop' });
    if (!result.ok) throw new Error(result.message);
    expect(findTicket(result.store, 'tk_1')?.status).toBe('stopped');
  });

  it('没有这个选项时报错', () => {
    const result = answeredOf(asked(), { id: 'tk_1', at: LATER, value: 'zzz' });
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.code).toBe('no-option');
  });
});

describe('reportedOf', () => {
  it('完成：状态 done 且今日完成 +1', () => {
    const result = reportedOf(accepted(), { id: 'tk_1', at: LATER, kind: 'done', note: '修好了' });
    if (!result.ok) throw new Error(result.message);
    expect(findTicket(result.store, 'tk_1')?.status).toBe('done');
    expect(result.store.counters.done).toBe(1);
  });

  it('受阻：挂回等拍板，自动生成继续/终止选项', () => {
    const result = reportedOf(accepted(), { id: 'tk_1', at: LATER, kind: 'blocked', note: '权限不够' });
    if (!result.ok) throw new Error(result.message);
    const ticket = findTicket(result.store, 'tk_1');
    expect(ticket?.status).toBe('attention');
    expect(ticket?.question?.options.map((one) => one.value)).toEqual(['resume', 'stop']);
  });

  it('进展：保持 running 并更新说明', () => {
    const result = reportedOf(accepted(), { id: 'tk_1', at: LATER, kind: 'progress', note: '改完一半' });
    if (!result.ok) throw new Error(result.message);
    const ticket = findTicket(result.store, 'tk_1');
    expect(ticket?.status).toBe('running');
    expect(ticket?.note).toBe('改完一半');
  });
});

describe('screenedOf 与 countersToday', () => {
  it('快筛与忽略累加到当天', () => {
    const result = screenedOf(EMPTY, { at: AT, screened: 128, ignored: 9 });
    if (!result.ok) throw new Error(result.message);
    expect(result.store.counters).toMatchObject({ day: '2026-12-02', screened: 128, ignored: 9 });
  });

  it('跨天就归零重来，工单不动', () => {
    const day = { ...EMPTY.counters, day: '2026-12-02', screened: 5 };
    expect(countersToday(day, NEXT_DAY)).toEqual({ day: '2026-12-03', screened: 0, accepted: 0, ignored: 0, done: 0 });
    expect(countersToday(day, LATER)).toBe(day);
  });
});

describe('stoppedOf', () => {
  it('停掉并把问句清空', () => {
    const asked = askedOf(accepted(), {
      id: 'tk_1',
      at: LATER,
      question: { text: '问', options: [{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }] },
    });
    if (!asked.ok) throw new Error(asked.message);
    const result = stoppedOf(asked.store, { id: 'tk_1', at: LATER });
    if (!result.ok) throw new Error(result.message);
    const ticket = findTicket(result.store, 'tk_1');
    expect(ticket?.status).toBe('stopped');
    expect(ticket?.question).toBeNull();
  });
});
