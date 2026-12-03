import type { ClientContext, UnitClientApi, UnitClientFace } from '@dsh-workbench/core/contract';
import { SuperAgentCard } from './components/SuperAgentCard';
import { DECLARED_TOOLS } from './declared-tools';
import { messages } from './messages';

const UNIT_ID = 'superagent';
const WRITE_TOOLS = [DECLARED_TOOLS.accept.name, DECLARED_TOOLS.ask.name, DECLARED_TOOLS.report.name];

function short(raw: unknown, limit: number): string {
  const text = typeof raw === 'string' ? raw.replace(/\s+/g, ' ').trim() : '';
  return text.length > limit ? `${text.slice(0, limit)}…` : text;
}

const face: UnitClientFace = {
  unit: UNIT_ID,
  messages,
  card: (props) =>
    SuperAgentCard({
      path: props.world?.current?.workspace?.path ?? '',
      refreshToken: props.refreshToken,
      onRefresh: props.onRefresh,
      t: props.t,
    }),
  approval: {
    tools: WRITE_TOOLS,
    plan: (input, t) => {
      const title = short(input.args['title'], 60) || short(input.args['question'], 60) || short(input.args['note'], 60);
      return {
        object: t('superagent.approval.object'),
        objectLabel: t('superagent.approval.objectLabel'),
        change: t('superagent.approval.change'),
        target: t('superagent.approval.target'),
        impact: t('superagent.approval.impact'),
        ...(title === '' ? {} : { extra: [{ label: t('superagent.approval.extraLabel'), value: title }] }),
      };
    },
  },
};

export const inject = ['workbenchUnits'];

export function apply(ctx: ClientContext): void {
  const units = (ctx.get as (name: string) => UnitClientApi | undefined)('workbenchUnits');
  if (units === undefined) {
    console.warn(`[${UNIT_ID}] 外壳没有提供 workbenchUnits 服务：这张卡片装不进来`);
    return;
  }
  ctx.effect(() => units.registerUnit(face), `@dsh-workbench/module-superagent: 注册 ${UNIT_ID}`);
}
