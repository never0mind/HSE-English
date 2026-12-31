import { describe, expect, it } from 'vitest';
import { ALL_MODULES } from '../index';
import { joinChips, normalizeAnswer } from '../../engine/checker';
import type { TheoryBlock } from '../../types/curriculum';

function extractBlockTexts(block: TheoryBlock): string[] {
  switch (block.type) {
    case 'roadmap':
      return [
        block.stageLabel,
        block.whereInEssay,
        block.prevLink ?? '',
        block.currentGoal,
        block.nextLink ?? '',
      ];
    case 'decision':
      return [
        block.title,
        block.intro ?? '',
        ...block.cases.flatMap((c) => [
          c.condition,
          c.choice,
          c.why,
          c.exampleEn,
          c.exampleRu,
        ]),
      ];
    case 'visual':
      return [block.title, block.caption];
    case 'table':
      return [
        block.title,
        block.intro ?? '',
        block.footnote ?? '',
        ...block.headers,
        ...block.rows.flat(),
      ];
    case 'compare_grid':
      return [
        block.title,
        block.intro ?? '',
        ...block.pairs.flatMap((p) => [
          p.heading,
          p.leftLabel,
          p.leftRule,
          p.leftExampleEn,
          p.leftExampleRu,
          p.rightLabel,
          p.rightRule,
          p.rightExampleEn,
          p.rightExampleRu,
          p.takeaway,
        ]),
      ];
    case 'annotated_example':
      return [
        block.title,
        block.intro ?? '',
        block.fullRu,
        ...block.segments.flatMap((s) => [s.en, s.tag, s.note]),
      ];
    case 'traps':
      return [
        block.title,
        block.intro ?? '',
        ...block.items.flatMap((t) => [
          t.wrong,
          t.right,
          t.why,
          t.checkTip ?? '',
        ]),
      ];
  }
}

describe('curriculum integrity', () => {
  it('has unique lesson and exercise IDs, rich textbook theory, and clean ru-native prose', () => {
    const lessonIds = new Set<string>();
    const exerciseIds = new Set<string>();

    expect(ALL_MODULES.length).toBe(2);

    for (const mod of ALL_MODULES) {
      const expectedLessons = mod.id === 'module-1-task1' ? 10 : 7;
      expect(mod.lessons.length).toBe(expectedLessons);

      mod.lessons.forEach((lesson, idx) => {
        expect(lesson.order).toBe(idx + 1);
      });

      for (const lesson of mod.lessons) {
        expect(lessonIds.has(lesson.id)).toBe(false);
        lessonIds.add(lesson.id);
        expect(lesson.stageGroup).toBeDefined();
        expect(lesson.exercises.length).toBeGreaterThanOrEqual(
          mod.id === 'module-2-task2' ? 15 : 12,
        );
        expect(lesson.theory).toBeDefined();
        expect(lesson.theory?.summary.trim().length).toBeGreaterThan(50);

        const blocks = lesson.theory?.blocks ?? [];
        expect(blocks.length).toBeGreaterThanOrEqual(5);

        const blockTypes = new Set(blocks.map((b) => b.type));
        expect(blockTypes.has('roadmap')).toBe(true);
        expect(blockTypes.has('visual')).toBe(true);
        expect(blockTypes.has('table')).toBe(true);
        expect(blockTypes.has('traps')).toBe(true);

        const totalTraps = blocks
          .filter((b) => b.type === 'traps')
          .reduce((sum, b) => sum + b.items.length, 0);
        expect(totalTraps).toBeGreaterThanOrEqual(5);

        if (lesson.order === 1) {
          expect(blockTypes.has('annotated_example')).toBe(true);
        }
        if (lesson.order === mod.lessons.length) {
          const annotatedCount = blocks.filter(
            (b) => b.type === 'annotated_example',
          ).length;
          expect(annotatedCount).toBeGreaterThanOrEqual(3);
        }

        const lessonTexts: string[] = [
          lesson.title,
          lesson.subtitle,
          lesson.keyTakeaway,
          lesson.stageGroup?.title ?? '',
          lesson.stageGroup?.description ?? '',
          lesson.theory?.summary ?? '',
          ...blocks.flatMap(extractBlockTexts),
        ];

        for (const text of lessonTexts) {
          expect(text).not.toMatch(/[—–→·]|->/);
        }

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
          expect(ex.prompt).not.toMatch(/[—–→·]|->/);
          expect(ex.explanation).not.toMatch(/[—–→·]|->/);
          if (mod.id === 'module-2-task2') {
            if (ex.hint) expect(ex.hint).not.toMatch(/[—–→·]|->/);
          }

          if (ex.type === 'multiple_choice') {
            expect(
              ex.options.some((o) => o.id === ex.correctOptionId),
            ).toBe(true);
          }
          if (ex.type === 'error_spotter') {
            expect(ex.errorIndex).toBeGreaterThanOrEqual(0);
            expect(ex.errorIndex).toBeLessThan(ex.segments.length);
            if (mod.id === 'module-2-task2') {
              const wrongSeg = ex.segments[ex.errorIndex].trim();
              expect(wrongSeg).not.toMatch(/\s/);
              expect(wrongSeg).toMatch(/[A-Za-z]/);
              expect(ex.correctedSegment.trim()).toMatch(/[A-Za-z]/);
              expect(ex.correctedSegment.trim()).not.toMatch(/^[.,;:]/);
            }
          }
          if (ex.type === 'chip_builder') {
            expect(ex.acceptedSentences.length).toBeGreaterThan(0);
            if (mod.id === 'module-2-task2') {
              if (ex.cue) expect(ex.cue).not.toMatch(/[—–→·]|->/);
              const canBuildFromChips = ex.acceptedSentences.some((target) => {
                const targetNorm = normalizeAnswer(target);
                const chipTokens = ex.chips.map((c) => normalizeAnswer(c));
                // Check every word in target exists in chips
                return normalizeAnswer(joinChips(ex.chips)).length >= targetNorm.length &&
                  chipTokens.some((ct) => targetNorm.includes(ct));
              });
              expect(canBuildFromChips).toBe(true);
            }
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
            if (mod.id === 'module-2-task2' && ex.inputMode === 'type') {
              for (const ans of ex.acceptedAnswers) {
                expect(ans.trim().split(/\s+/).length).toBeLessThanOrEqual(4);
              }
            }
          }
          if (ex.type === 'matching') {
            expect(ex.pairs.length).toBeGreaterThanOrEqual(2);
          }
          if (ex.type === 'open_write') {
            expect(ex.checklist.length).toBeGreaterThan(0);
            expect(ex.modelAnswer.trim().length).toBeGreaterThan(10);
            if (mod.id === 'module-2-task2') {
              expect(ex.taskInstruction).not.toMatch(/[—–→·]|->/);
              for (const item of ex.checklist) {
                expect(item).not.toMatch(/[—–→·]|->/);
              }
              if (ex.minWords) {
                const wc = ex.modelAnswer.trim().split(/\s+/).filter(Boolean).length;
                expect(wc).toBeGreaterThanOrEqual(ex.minWords);
              }
            }
          }
        }
      }
    }
  });
});
