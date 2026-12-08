import { CURRICULUM_MODULES } from './module1_task1';
import type { Module } from '../types/curriculum';

/**
 * Central registry of all curriculum modules.
 * Future modules (Sorokina extra graphs, Task 2, Quizlet vocab sets)
 * are appended here without modifying App.tsx.
 */
export const ALL_MODULES: Module[] = [...CURRICULUM_MODULES];
