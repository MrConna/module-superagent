import { createElement as h } from 'react';
import { kit } from '@dsh-workbench/core/client';
import type { QueueView } from '../model/view';
import { AttentionSection } from './AttentionSection';
import type { QueueActions } from './QueueRows';
import { RunningSection } from './RunningSection';
import styles from './QueueBody.module.css';

const { CenteredState, EmptyState, IconPanelScreen } = kit.components;
const UNIT_ID = 'superagent';

export interface QueueBodyProps {
  readonly kind: 'idle' | 'loading' | 'error' | 'ready' | 'empty';
  readonly detail: string;
  readonly view: QueueView | undefined;
  readonly t: (key: string, params?: Record<string, unknown>) => string;
  readonly actions: QueueActions;
}

function countersLine(view: QueueView, t: QueueBodyProps['t']): ReturnType<typeof h> {
  const counters = view.counters;
  const parts = [
    `${t(`${UNIT_ID}.screenedLabel`)} ${String(counters.screened)}`,
    `${t(`${UNIT_ID}.acceptedLabel`)} ${String(counters.accepted)}`,
    `${t(`${UNIT_ID}.ignoredLabel`)} ${String(counters.ignored)}`,
    `${t(`${UNIT_ID}.doneLabel`)} ${String(counters.done)}`,
  ];
  return h('p', { className: styles.counter }, `${t(`${UNIT_ID}.today`)} · ${parts.join(' · ')}`);
}

export function QueueBody({ kind, detail, view, t, actions }: QueueBodyProps): ReturnType<typeof h> {
  if (kind === 'idle') {
    return h(CenteredState, { icon: null, title: t(`${UNIT_ID}.needProject`), compact: true });
  }
  if (kind === 'loading') {
    return h(CenteredState, {
      icon: null,
      title: t(`${UNIT_ID}.loading`),
      hint: t(`${UNIT_ID}.loadingHint`),
      compact: true,
    });
  }
  if (kind === 'error') {
    return h(CenteredState, {
      icon: null,
      title: t(`${UNIT_ID}.errorTitle`),
      detail,
      hint: t(`${UNIT_ID}.errorHint`),
      compact: true,
    });
  }
  if (view === undefined) return h(CenteredState, { icon: null, title: t(`${UNIT_ID}.loading`), compact: true });

  if (kind === 'empty') {
    return h(
      'div',
      { className: styles.body },
      h(EmptyState, { text: t(`${UNIT_ID}.empty`), icon: h(IconPanelScreen, { size: 20 }), compact: true }),
      countersLine(view, t),
    );
  }

  return h(
    'div',
    { className: styles.body },
    h(AttentionSection, { t, items: view.attention, actions }),
    h(RunningSection, { t, items: view.running, actions }),
    countersLine(view, t),
  );
}
