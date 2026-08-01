import { WeekPlan } from '../types';
import { MM_WEEKS_ALL } from './mmWeeksData';

export const generateMM14WeekProgram = (): WeekPlan[] => {
  return MM_WEEKS_ALL;
};

export const INITIAL_MM_14_PLAN = {
  id: 'mm-14-weeks',
  name: 'MM 14-nedeljni program',
  weeks: generateMM14WeekProgram()
};


