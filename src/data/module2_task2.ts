import type { Module } from '../types/curriculum';
import { M2_PART1_LESSONS } from './m2_part1_foundation';
import { M2_PART2_LESSONS } from './m2_part2_body_grammar';
import { M2_PART3_LESSONS } from './m2_part3_finish_core';

export const MODULE2_TASK2: Module[] = [
  {
    id: 'module-2-task2',
    title: 'Writing Task 2',
    shortTitle: 'Task 2: Эссе',
    description:
      'Пошаговый маршрут: от разбора 6 типов заданий до готового эссе на 270-310 слов.',
    source: 'tutor_pdf',
    lessons: [
      ...M2_PART1_LESSONS,
      ...M2_PART2_LESSONS,
      ...M2_PART3_LESSONS,
    ],
  },
];
