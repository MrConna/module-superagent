import { createElement as h } from 'react';
import type { RunningItem } from '../model/view';
import { Item, Section, askStop, metaOf, stopBar, type QueueActions, type Translate } from './QueueRows';

export interface RunningSectionProps {
  readonly t: Translate;
  readonly items: readonly RunningItem[];
  readonly actions: QueueActions;
}

export function RunningSection({ t, items, actions }: RunningSectionProps): ReturnType<typeof h> {
  const rows = items.map((item) =>
    h(Item, {
      id: item.id,
      title: item.title,
      meta: metaOf(t, item.source, item.note, item.startedAt),
      tail: actions.confirming === item.id ? stopBar(t, item.id, actions) : askStop(t, item.id, actions),
    }),
  );
  return h(Section, { t, titleKey: 'runningTitle', emptyKey: 'noRunning', rows });
}
