import { describe, expect, it } from 'vitest';
import {
  OPTION_LIMIT,
  TICKET_LIMIT,
  dayOf,
  optionsOf,
  problemOfOptions,
  problemOfText,
  problemOfTitle,
  storeOf,
} from '../ticket';

const AT = '2026-12-02T05:00:00.000Z';

function ticket(overrides: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    id: 'tk_0001',
    title: '把 SSO 的报错修掉',
    source: 'GitHub',
    status: 'running',
    createdAt: AT,
    updatedAt: AT,
    askedAt: '',
    question: { text: '走哪条路？', options: [{ value: 'a', label: '方案 A' }] },
    answer: '',
    note: '',
    ...overrides,
  };
}

describe('storeOf', () => {
  it('空值给空队列与全零计数', () => {
    expect(storeOf(null)).toEqual({
      tickets: [],
      counters: { day: '', screened: 0, accepted: 0, ignored: 0, done: 0 },
    });
  });

  it('丢掉缺字段与非法状态的工单，保留合法的', () => {
    const store = storeOf({
      tickets: [ticket(), ticket({ id: '' }), ticket({ title: '  ' }), ticket({ status: 'weird' }), ticket({ createdAt: '' })],
    });
    expect(store.tickets).toHaveLength(1);
    expect(store.tickets[0]?.title).toBe('把 SSO 的报错修掉');
  });

  it('超过上限只留前 TICKET_LIMIT 条', () => {
    const many = Array.from({ length: TICKET_LIMIT + 5 }, (_one, index) => ticket({ id: `tk_${String(index)}` }));
    expect(storeOf({ tickets: many }).tickets).toHaveLength(TICKET_LIMIT);
  });

  it('计数只认非负整数', () => {
    const store = storeOf({ counters: { day: '2026-12-02', screened: 3.5, accepted: -1, ignored: 2, done: 0 } });
    expect(store.counters).toEqual({ day: '2026-12-02', screened: 0, accepted: 0, ignored: 2, done: 0 });
  });

  it('question 缺 text 或没有合法选项就当没有问句', () => {
    expect(storeOf({ tickets: [ticket({ question: { text: '', options: [{ value: 'a', label: 'A' }] } })] }).tickets[0]?.question).toBeNull();
    expect(storeOf({ tickets: [ticket({ question: { text: '问', options: [] } })] }).tickets[0]?.question).toBeNull();
  });
});

describe('dayOf', () => {
  it('给出本地日', () => {
    expect(dayOf('2026-12-02T05:00:00.000Z')).toMatch(/^2026-12-0[12]$/);
  });

  it('坏值给空串', () => {
    expect(dayOf('不是时间')).toBe('');
  });
});

describe('problemOfTitle', () => {
  it('缺与空都拦下', () => {
    expect(problemOfTitle(undefined)).toContain('标题');
    expect(problemOfTitle('   ')).toContain('空的');
  });

  it('太长按字符数拦', () => {
    expect(problemOfTitle('一'.repeat(81))).toContain('80');
    expect(problemOfTitle('一'.repeat(80))).toBeUndefined();
  });
});

describe('problemOfText', () => {
  it('缺、空、太长', () => {
    expect(problemOfText(3, 10, '问题')).toContain('一句话');
    expect(problemOfText(' ', 10, '问题')).toContain('空的');
    expect(problemOfText('字'.repeat(11), 10, '问题')).toContain('10');
    expect(problemOfText('字'.repeat(10), 10, '问题')).toBeUndefined();
  });
});

describe('problemOfOptions 与 optionsOf', () => {
  it('少于两个拦下，多于三个拦下', () => {
    expect(problemOfOptions([{ value: 'a', label: 'A' }])).toContain('两个');
    expect(
      problemOfOptions([
        { value: 'a', label: 'A' },
        { value: 'b', label: 'B' },
        { value: 'c', label: 'C' },
        { value: 'd', label: 'D' },
      ]),
    ).toContain(String(OPTION_LIMIT));
    expect(
      problemOfOptions([
        { value: 'a', label: 'A' },
        { value: 'b', label: 'B' },
      ]),
    ).toBeUndefined();
  });

  it('只留合法选项且不超过上限', () => {
    const options = optionsOf([
      { value: 'a', label: 'A' },
      { value: '', label: 'B' },
      { value: 'c', label: '' },
      { value: 'd', label: 'D' },
      { value: 'e', label: 'E' },
      { value: 'f', label: 'F' },
    ]);
    expect(options.map((one) => one.value)).toEqual(['a', 'd', 'e']);
  });
});
