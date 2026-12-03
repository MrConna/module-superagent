import { createElement as h } from 'react';
import { kit } from '@dsh-workbench/core/client';
import {
  CONCURRENCY_CHOICES,
  MODES,
  SOURCE_CHOICES,
  type IntakeMode,
  type Prefs,
} from '../model/prefs';
import styles from './QueueBody.module.css';

const { ChoiceGroup, Field, SelectField } = kit.components;
const UNIT_ID = 'superagent';

type Translate = (key: string, params?: Record<string, unknown>) => string;

export interface SettingsSectionProps {
  readonly t: Translate;
  readonly prefs: Prefs;
  readonly busy: boolean;
  readonly onChange: (patch: Partial<Prefs>) => void;
}

const MODE_LABELS: Record<IntakeMode, string> = {
  record: 'modeRecord',
  named: 'modeNamed',
  infer: 'modeInfer',
};

export function SettingsSection({ t, prefs, busy, onChange }: SettingsSectionProps): ReturnType<typeof h> {
  return h(
    'div',
    { className: styles.settings },
    h(
      Field,
      { label: t(`${UNIT_ID}.modeLabel`), hint: t(`${UNIT_ID}.modeHint`) },
      h(ChoiceGroup, {
        label: t(`${UNIT_ID}.modeLabel`),
        name: 'superagent-mode',
        variant: 'ghost',
        disabled: busy,
        value: prefs.mode,
        options: MODES.map((mode) => ({ value: mode, label: t(`${UNIT_ID}.${MODE_LABELS[mode]}`) })),
        onChange: (next: string) => {
          const mode = MODES.find((one) => one === next);
          if (mode !== undefined) onChange({ mode });
        },
      }),
    ),
    h(
      Field,
      { label: t(`${UNIT_ID}.concurrencyLabel`), hint: t(`${UNIT_ID}.concurrencyHint`) },
      h(SelectField, {
        value: String(prefs.concurrency),
        disabled: busy,
        options: CONCURRENCY_CHOICES.map((choice) => ({
          value: String(choice),
          label: `${String(choice)}${t(`${UNIT_ID}.concurrencyUnit`)}`,
        })),
        onChange: (value: string) => {
          onChange({ concurrency: Number(value) });
        },
      }),
    ),
    h(
      Field,
      { label: t(`${UNIT_ID}.sourcesLabel`), hint: t(`${UNIT_ID}.sourcesHint`) },
      h(ChoiceGroup, {
        label: t(`${UNIT_ID}.sourcesLabel`),
        name: 'superagent-sources',
        multi: true,
        variant: 'ghost',
        disabled: busy,
        values: prefs.sources,
        options: SOURCE_CHOICES.map((one) => ({ value: one, label: one })),
        onChange: (next: readonly string[]) => {
          onChange({ sources: next });
        },
      }),
    ),
  );
}
