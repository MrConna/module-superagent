export const DECLARED_TOOLS = {
  queue: { name: 'superagent_queue', writes: false },
  accept: { name: 'superagent_accept', writes: true },
  ask: { name: 'superagent_ask', writes: true },
  report: { name: 'superagent_report', writes: true },
} as const;

export type DeclaredToolKey = keyof typeof DECLARED_TOOLS;
