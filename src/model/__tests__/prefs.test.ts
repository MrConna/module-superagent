import { describe, expect, it } from 'vitest';
import { DEFAULT_PREFS, applyPrefs, prefsOf, type PrefStore } from '../prefs';

function memStore(seed: unknown = null): PrefStore & { readonly value: unknown; readonly writes: number } {
  let value: unknown = seed;
  let writes = 0;
  return {
    read: () => value,
    write: (_name: string, next: unknown) => {
      value = next;
      writes += 1;
    },
    remove: () => {
      value = null;
      writes += 1;
    },
    get value() {
      return value;
    },
    get writes() {
      return writes;
    },
  };
}

describe('prefsOf', () => {
  it('没有保存过就用默认值', () => {
    expect(prefsOf(memStore())).toEqual(DEFAULT_PREFS);
  });

  it('脏值逐项回落到默认值', () => {
    expect(prefsOf(memStore({ mode: '随便', concurrency: 99, sources: ['火星'] }))).toEqual(DEFAULT_PREFS);
  });

  it('只认已知来源，保留顺序', () => {
    expect(prefsOf(memStore({ mode: 'record', concurrency: 3, sources: ['飞书', 'GitHub'] }))).toEqual({
      mode: 'record',
      concurrency: 3,
      sources: ['GitHub', '飞书'],
    });
  });
});

describe('applyPrefs', () => {
  it('只给一个键就只改那个键', () => {
    const store = memStore();
    expect(applyPrefs(store, { mode: 'infer' }).prefs).toEqual({ ...DEFAULT_PREFS, mode: 'infer' });
    expect(store.writes).toBe(1);
  });

  it('非法模式与非法并发上限都拦下且不写盘', () => {
    const store = memStore();
    expect(() => applyPrefs(store, { mode: 'nope' })).toThrow(/接单模式/);
    expect(() => applyPrefs(store, { concurrency: 9 })).toThrow(/并发上限/);
    expect(store.writes).toBe(0);
  });

  it('来源一个都不选就拦下', () => {
    expect(() => applyPrefs(memStore(), { sources: [] })).toThrow(/至少/);
  });

  it('reset 回到默认值', () => {
    const store = memStore({ mode: 'record', concurrency: 4, sources: ['GitHub'] });
    expect(applyPrefs(store, { reset: true }).prefs).toEqual(DEFAULT_PREFS);
    expect(store.value).toBeNull();
  });
});
