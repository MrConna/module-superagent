import { createElement as h } from 'react';
import { kit } from '@dsh-workbench/core/client';
import type { AttentionItem } from '../model/view';
import type { TicketOption } from '../model/ticket';
import { Item, Section, metaOf, stopBar, type QueueActions, type Translate } from './QueueRows';

const { FormActions } = kit.components;

export interface AttentionSectionProps {
  readonly t: Translate;
  readonly items: readonly AttentionItem[];
  readonly actions: QueueActions;
}

function answerActions(item: AttentionItem, actions: QueueActions): ReturnType<typeof h> {
  return h(FormActions, {
    actions: item.options.map((option: TicketOption, index: number) => ({
      key: option.value,
      label: option.label,
      kind: index === 0 ? ('primary' as const) : ('default' as const),
      disabled: actions.busy,
      onClick: () => {
        actions.onAnswer(item.id, option.value);
      },
    })),
  });
}

export function AttentionSection({ t, items, actions }: AttentionSectionProps): ReturnType<typeof h> {
  const rows = items.map((item) =>
    h(Item, {
      id: item.id,
      title: item.title,
      meta: metaOf(t, item.source, '', item.askedAt),
      line: item.question,
      tail: actions.confirming === item.id ? stopBar(t, item.id, actions) : answerActions(item, actions),
    }),
  );
  return h(Section, { t, titleKey: 'attentionTitle', emptyKey: 'noAttention', rows });
}
