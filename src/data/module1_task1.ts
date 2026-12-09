import type { Module } from '../types/curriculum';
import { M1_PART1_LESSONS } from './m1_part1_structure';
import { M1_PART2_LESSONS } from './m1_part2_figures_shares';
import { M1_PART3_LESSONS } from './m1_part3_trends_time';
import { M1_PART4_LESSONS } from './m1_part4_compare_essays';

export const CURRICULUM_MODULES: Module[] = [
  {
    id: 'module-1-task1',
    title: 'Writing Task 1',
    description: 'Все 26 страниц памятки репетитора в 10 последовательных уроках.',
    source: 'tutor_pdf',
    lessons: [
      ...M1_PART1_LESSONS,
      ...M1_PART2_LESSONS,
      ...M1_PART3_LESSONS,
      ...M1_PART4_LESSONS,
    ],
  },
];
