export interface SkillNode {
  id: string;
  name: string;
  description: string;
  type: 'Efficiency' | 'Knowledge' | 'Speed';
  cost: number;
  maxLevel: number;
}

export const SKILL_TREES: Record<string, SkillNode[]> = {
  'Efficiency': [
    { id: 'eff1', name: 'Time Stop', description: 'Stop time for 14 seconds. Cooldown: 120 seconds.', type: 'Efficiency', cost: 0, maxLevel: 1 },
    { id: 'eff3', name: 'Time Erase', description: 'Skip the current theory or lesson section.', type: 'Efficiency', cost: 5, maxLevel: 1 },
    { id: 'eff4', name: 'Gold Experience Requiem', description: 'Return to Zero: Prevent any XP loss or reset state.', type: 'Efficiency', cost: 10, maxLevel: 1 },
  ],
  'Knowledge': [
    { id: 'knw1', name: 'Deep Focus', description: 'Increase EXP gain from lessons by 15%.', type: 'Knowledge', cost: 3, maxLevel: 5 },
    { id: 'knw4', name: 'Grand Scholar', description: 'Ultimate knowledge boost for all learning.', type: 'Knowledge', cost: 12, maxLevel: 1 },
  ],
  'Speed': [
    { id: 'spd1', name: 'Quick Reflexes', description: 'Increase spin rate for daily rewards.', type: 'Speed', cost: 2, maxLevel: 5 },
    { id: 'spd2', name: 'The Hand', description: 'Erase 2 wrong answers from any Quiz.', type: 'Speed', cost: 5, maxLevel: 1 },
    { id: 'spd3', name: 'Acceleration', description: 'Triple XP and SP gain speed for 2 minutes.', type: 'Speed', cost: 30, maxLevel: 1 },
    { id: 'spd4', name: 'Sonic Developer', description: 'Maximum speed in all game interactions.', type: 'Speed', cost: 15, maxLevel: 1 },
  ]
};

export const ALL_SKILLS = [...SKILL_TREES['Efficiency'], ...SKILL_TREES['Knowledge'], ...SKILL_TREES['Speed']];
