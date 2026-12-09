import { describe, expect, it } from 'vitest';
import { CURRICULUM_MODULES } from '../module1_task1';

describe('curriculum integrity', () => {
  it('has unique lesson and exercise IDs with valid sources and answers', () => {
    const lessonIds = new Set<string>();
    const exerciseIds = new Set<string>();

    expect(CURRICULUM_MODULES.length).toBeGreaterThan(0);

    for (const mod of CURRICULUM_MODULES) {
      expect(mod.lessons.length).toBeGreaterThan(0);

      for (const lesson of mod.lessons) {
        expect(lessonIds.has(lesson.id)).toBe(false);
        lessonIds.add(lesson.id);
        expect(lesson.exercises.length).toBeGreaterThanOrEqual(12);
        expect(lesson.brief).toBeDefined();
        expect(lesson.brief?.bullets.length).toBeGreaterThanOrEqual(3);
        expect(lesson.brief?.watchOut.trim().length).toBeGreaterThan(10);

        const stages = new Set(lesson.exercises.map((e) => e.stage));
        expect(stages.has(1)).toBe(true);
        expect(stages.has(2)).toBe(true);
        expect(stages.has(3)).toBe(true);

        for (const ex of lesson.exercises) {
          expect(exerciseIds.has(ex.id)).toBe(false);
          exerciseIds.add(ex.id);
          expect(['tutor_pdf', 'sorokina_course', 'hse_official']).toContain(
            ex.source,
          );
          expect(ex.explanation.trim().length).toBeGreaterThan(10);

          if (ex.type === 'multiple_choice') {
            expect(
              ex.options.some((o) => o.id === ex.correctOptionId),
            ).toBe(true);
          }
          if (ex.type === 'error_spotter') {
            expect(ex.errorIndex).toBeGreaterThanOrEqual(0);
            expect(ex.errorIndex).toBeLessThan(ex.segments.length);
          }
          if (ex.type === 'chip_builder') {
            expect(ex.acceptedSentences.length).toBeGreaterThan(0);
          }
          if (ex.type === 'gap_fill') {
            expect(ex.sentenceWithGap).toContain('___');
            expect(ex.acceptedAnswers.length).toBeGreaterThan(0);
            if (ex.placeholder) {
              const lowerPlaceholder = ex.placeholder.toLowerCase();
              for (const ans of ex.acceptedAnswers) {
                expect(lowerPlaceholder).not.toContain(ans.toLowerCase());
              }
            }
          }
          if (ex.type === 'matching') {
            expect(ex.pairs.length).toBeGreaterThanOrEqual(2);
          }
          if (ex.type === 'open_write') {
            expect(ex.checklist.length).toBeGreaterThan(0);
            expect(ex.modelAnswer.trim().length).toBeGreaterThan(10);
          }
        }
      }
    }
  });
});
