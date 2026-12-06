import type { Metric } from '@dark-novelinhas/core';

export * from './collector.js';

// Termômetro da meta — lucro líquido = receita acumulada − custos de API.
// Meta: R$ 1.000 em 90 dias (GOAL_TARGET_BRL / GOAL_DAYS / GOAL_START_DATE).
export interface GoalState {
  targetBrl: number;
  revenueBrl: number;
  apiCostsBrl: number;
  netBrl: number;
  remainingBrl: number;
  progressPct: number;
  daysElapsed: number;
  daysLeft: number;
  dailyPaceNeededBrl: number;
}

const DAY_MS = 86_400_000;

export function goalThermometer(input: {
  targetBrl: number;
  revenueBrlCents: number;
  apiCostsBrlCents: number;
  startDate: Date;
  goalDays: number;
  now?: Date;
}): GoalState {
  const now = input.now ?? new Date();
  const revenueBrl = input.revenueBrlCents / 100;
  const apiCostsBrl = input.apiCostsBrlCents / 100;
  const netBrl = revenueBrl - apiCostsBrl;
  const daysElapsed = Math.max(0, Math.floor((now.getTime() - input.startDate.getTime()) / DAY_MS));
  const daysLeft = Math.max(0, input.goalDays - daysElapsed);
  const remainingBrl = Math.max(0, input.targetBrl - netBrl);
  return {
    targetBrl: input.targetBrl,
    revenueBrl,
    apiCostsBrl,
    netBrl,
    remainingBrl,
    progressPct: Math.min(100, (netBrl / input.targetBrl) * 100),
    daysElapsed,
    daysLeft,
    dailyPaceNeededBrl: daysLeft > 0 ? remainingBrl / daysLeft : remainingBrl,
  };
}
