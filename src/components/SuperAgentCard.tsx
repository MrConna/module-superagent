import { createElement as h, useState } from 'react';
import { Button } from '@deepseek-ai/dsh-client-ui-primitives';
import { kit } from '@dsh-workbench/core/client';
import { queueStateOf, type QueueView } from '../model/view';
import { ANSWER_RESOURCE, QUEUE_ROUTE, STOP_RESOURCE } from '../model/ticket';
import { DEFAULT_PREFS, PREFS_RESOURCE, PREFS_ROUTE, type Prefs } from '../model/prefs';
import { QueueBody } from './QueueBody';
import { SettingsSection } from './SettingsSection';
import styles from './SuperAgentCard.module.css';

const UNIT_ID = 'superagent';

const { Card, Note } = kit.components;
const { useApiResource, useHostWrite } = kit.hooks;

interface QueuePayload {
  readonly ok: boolean;
  readonly view?: QueueView;
}

interface PrefsPayload {
  readonly ok: boolean;
  readonly prefs?: Prefs;
}

export interface SuperAgentCardProps {
  readonly path: string;
  readonly refreshToken: number;
  readonly onRefresh: () => void;
  readonly t: (key: string, params?: Record<string, unknown>) => string;
}

export function SuperAgentCard(props: SuperAgentCardProps): ReturnType<typeof h> {
  const [turn, setTurn] = useState(0);
  const [confirming, setConfirming] = useState('');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const path = props.path === '' ? undefined : props.path;
  const enabled = props.path !== '';

  const resource = useApiResource<QueuePayload>(QUEUE_ROUTE, { path }, props.refreshToken + turn, { enabled });
  const prefsResource = useApiResource<PrefsPayload>(PREFS_ROUTE, { path }, turn, { enabled });
  const answerWrite = useHostWrite<{ view?: QueueView }>({
    channel: 'actions',
    resource: ANSWER_RESOURCE,
    networkText: props.t(`${UNIT_ID}.network`),
  });
  const stopWrite = useHostWrite<{ view?: QueueView }>({
    channel: 'actions',
    resource: STOP_RESOURCE,
    networkText: props.t(`${UNIT_ID}.network`),
  });
  const prefsWrite = useHostWrite<Prefs>({
    channel: 'prefs',
    resource: PREFS_RESOURCE,
    networkText: props.t(`${UNIT_ID}.network`),
  });

  const state = queueStateOf({
    phase: resource.phase,
    view: resource.value?.view,
    error: resource.error,
  });

  const sendAnswer = (id: string, value: string): void => {
    void answerWrite.send({ path: props.path, id, value }).then((outcome) => {
      if (outcome.ok) setTurn((one) => one + 1);
    });
  };

  const sendStop = (id: string): void => {
    void stopWrite.send({ path: props.path, id }).then((outcome) => {
      setConfirming('');
      if (outcome.ok) setTurn((one) => one + 1);
    });
  };

  const failed = answerWrite.failed ?? stopWrite.failed ?? prefsWrite.failed;

  return h(
    Card,
    {
      t: props.t,
      title: props.t(`${UNIT_ID}.cardTitle`),
      refreshing: resource.phase === 'loading',
      onRefresh: () => {
        props.onRefresh();
        setTurn((one) => one + 1);
      },
    },
    h(QueueBody, {
      kind: state.kind,
      detail: state.kind === 'error' ? state.detail : '',
      view: 'view' in state ? state.view : undefined,
      t: props.t,
      actions: {
        busy: answerWrite.busy || stopWrite.busy,
        confirming,
        onAnswer: sendAnswer,
        onAskStop: setConfirming,
        onCancelStop: () => {
          setConfirming('');
        },
        onStop: sendStop,
      },
    }),
    failed === null ? null : h(Note, null, failed),
    h(
      'div',
      { className: styles.footer },
      h(
        Button,
        {
          variant: 'ghost',
          size: 'sm',
          disabled: !enabled,
          onClick: () => {
            setSettingsOpen((open) => !open);
          },
        },
        props.t(`${UNIT_ID}.settingsToggle`),
      ),
    ),
    settingsOpen
      ? h(SettingsSection, {
          t: props.t,
          prefs: prefsResource.value?.prefs ?? DEFAULT_PREFS,
          busy: prefsWrite.busy,
          onChange: (patch: Partial<Prefs>) => {
            void prefsWrite.send({ workspace: props.path, ...patch }).then((outcome) => {
              if (outcome.ok) setTurn((one) => one + 1);
            });
          },
        })
      : null,
  );
}
