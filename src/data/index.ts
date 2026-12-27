import { CURRICULUM_MODULES } from './module1_task1';
import { MODULE2_TASK2 } from './module2_task2';
import type { Module } from '../types/curriculum';

/**
 * Central registry of all curriculum modules.
 */
export const ALL_MODULES: Module[] = [...CURRICULUM_MODULES, ...MODULE2_TASK2];
