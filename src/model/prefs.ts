import { UNIT_ID } from './ticket';

export const PREF_FILE = 'prefs.json';
export const PREFS_ROUTE = `${UNIT_ID}/prefs`;
export const PREFS_RESOURCE = UNIT_ID;

export const MODES = ['record', 'named', 'infer'] as const;
export type IntakeMode = (typeof MODES)[number];

export const CONCURRENCY_CHOICES = [1, 2, 3, 4] as const;
export const SOURCE_CHOICES = ['GitHub', '飞书', '本工作区'] as const;

export interface PrefStore {
  read(name: string): unknown | null;
  write(name: string, value: unknown): void;
  remove(name: string): void;
}

export interface Prefs {
  readonly mode: IntakeMode;
  readonly concurrency: number;
  readonly sources: readonly string[];
}

export const DEFAULT_PREFS: Prefs = {
  mode: 'named',
  concurrency: 2,
  sources: SOURCE_CHOICES,
};

function recordOf(value: unknown): Record<string, unknown> {
  return typeof value === 'object' && value !== null ? (value as Record<string, unknown>) : {};
}

function modeOf(raw: unknown): IntakeMode | undefined {
  return MODES.find((one) => one === raw);
}

function concurrencyOf(raw: unknown): number | undefined {
  const parsed = typeof raw === 'number' ? raw : typeof raw === 'string' ? Number(raw) : Number.NaN;
  return CONCURRENCY_CHOICES.find((one) => one === parsed);
}

function sourcesOf(raw: unknown): string[] | undefined {
  if (!Array.isArray(raw)) return undefined;
  const picked = SOURCE_CHOICES.filter((one) => raw.includes(one));
  return picked.length === 0 ? undefined : picked;
}

export function prefsOf(store: PrefStore): Prefs {
  const stored = recordOf(store.read(PREF_FILE));
  return {
    mode: modeOf(stored['mode']) ?? DEFAULT_PREFS.mode,
    concurrency: concurrencyOf(stored['concurrency']) ?? DEFAULT_PREFS.concurrency,
    sources: sourcesOf(stored['sources']) ?? DEFAULT_PREFS.sources,
  };
}

export function applyPrefs(store: PrefStore, payload: unknown): { readonly prefs: Prefs } {
  if (typeof payload !== 'object' || payload === null) {
    throw new Error('偏好写需要一个对象：{ mode?, concurrency?, sources?, reset? }');
  }
  const body = payload as Record<string, unknown>;
  if (body['reset'] === true) {
    store.remove(PREF_FILE);
    return { prefs: DEFAULT_PREFS };
  }
  const current = prefsOf(store);
  const prefs: Prefs = { ...current };
  if (Object.prototype.hasOwnProperty.call(body, 'mode')) {
    const mode = modeOf(body['mode']);
    if (mode === undefined) throw new Error(`接单模式只认 ${MODES.join(' / ')}，收到「${String(body['mode'])}」`);
    (prefs as { mode: IntakeMode }).mode = mode;
  }
  if (Object.prototype.hasOwnProperty.call(body, 'concurrency')) {
    const concurrency = concurrencyOf(body['concurrency']);
    if (concurrency === undefined) {
      throw new Error(`并发上限只认 ${CONCURRENCY_CHOICES.join(' / ')}，收到「${String(body['concurrency'])}」`);
    }
    (prefs as { concurrency: number }).concurrency = concurrency;
  }
  if (Object.prototype.hasOwnProperty.call(body, 'sources')) {
    const sources = sourcesOf(body['sources']);
    if (sources === undefined) throw new Error(`允许来源至少要选一个：${SOURCE_CHOICES.join(' / ')}`);
    (prefs as { sources: readonly string[] }).sources = sources;
  }
  store.write(PREF_FILE, prefs);
  return { prefs };
}
