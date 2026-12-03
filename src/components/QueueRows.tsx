import { createElement as h } from 'react';
import { kit } from '@dsh-workbench/core/client';
import { when } from './when';
import styles from './QueueBody.module.css';

const { ConfirmBar, FormActions } = kit.components;
const UNIT_ID = 'superagent';

export type Translate = (key: string, params?: Record<string, unknown>) => string;

export interface QueueActions {
  readonly busy: boolean;
  readonly confirming: string;
  readonly onAnswer: (id: string, value: string) => void;
  readonly onAskStop: (id: string) => void;
  readonly onCancelStop: () => void;
  readonly onStop: (id: string) => void;
}

export interface SectionProps {
  readonly t: Translate;
  readonly titleKey: string;
  readonly emptyKey: string;
  readonly rows: readonly ReturnType<typeof h>[];
}

export function Section({ t, titleKey, emptyKey, rows }: SectionProps): ReturnType<typeof h> {
  const body =
    rows.length === 0 ? [h('p', { key: 'empty', className: styles.emptyLine }, t(`${UNIT_ID}.${emptyKey}`))] : rows;
  return h(
    'div',
    { className: styles.section },
    h('p', { className: styles.sectionTitle }, t(`${UNIT_ID}.${titleKey}`)),
    ...body,
  );
}

export interface ItemProps {
  readonly id: string;
  readonly title: string;
  readonly meta: string;
  readonly line?: string;
  readonly tail: ReturnType<typeof h>;
}

export function Item({ id, title, meta, line, tail }: ItemProps): ReturnType<typeof h> {
  const parts: ReturnType<typeof h>[] = [
    h('p', { key: 'title', className: styles.itemTitle }, title),
    h('p', { key: 'meta', className: styles.itemMeta }, meta),
  ];
  if (line !== undefined && line !== '') parts.push(h('p', { key: 'line', className: styles.question }, line));
  parts.push(tail);
  return h('div', { key: id, className: styles.item }, ...parts);
}

export function metaOf(t: Translate, source: string, note: string, at: string): string {
  return [source, note, when(at, t)].filter((one) => one !== '').join(' · ');
}

export function stopBar(t: Translate, id: string, actions: QueueActions): ReturnType<typeof h> {
  return h(ConfirmBar, {
    title: t(`${UNIT_ID}.stopAsk`),
    actions: [
      { key: 'cancel', label: t(`${UNIT_ID}.stopCancel`), onClick: actions.onCancelStop },
      {
        key: 'stop',
        label: t(`${UNIT_ID}.stopLabel`),
        kind: 'danger',
        busy: actions.busy,
        onClick: () => {
          actions.onStop(id);
        },
      },
    ],
  });
}

export function askStop(t: Translate, id: string, actions: QueueActions): ReturnType<typeof h> {
  return h(FormActions, {
    actions: [
      {
        key: 'stop',
        label: t(`${UNIT_ID}.stopLabel`),
        disabled: actions.busy,
        onClick: () => {
          actions.onAskStop(id);
        },
      },
    ],
  });
}
