import { describe, expect, it } from 'vitest';
import {
  checkChipBuilder,
  checkErrorSpotter,
  checkGapFill,
  checkMultipleChoice,
  formatOpenWriteForChat,
  joinChips,
  normalizeAnswer,
  splitErrorSpotterToWords,
} from '../checker';

describe('checker engine', () => {
  it('normalizes casing, spaces, apostrophes and trailing punctuation', () => {
    expect(normalizeAnswer('  Accounted   for. ')).toBe('accounted for');
    expect(normalizeAnswer('It’s  a  figure!')).toBe("it's a figure");
    expect(normalizeAnswer('Overall , both rose.')).toBe('overall, both rose');
    expect(normalizeAnswer('respectively,')).toBe('respectively');
  });

  it('checks multiple choice accurately', () => {
    const res = checkMultipleChoice(
      {
        id: 't1',
        type: 'multiple_choice',
        source: 'tutor_pdf',
        prompt: 'Pick one',
        explanation: 'exp',
        options: [
          { id: 'a', text: 'Wrong' },
          { id: 'b', text: 'Right' },
        ],
        correctOptionId: 'b',
      },
      'b',
    );
    expect(res.isCorrect).toBe(true);
    expect(res.correctDisplay).toBe('Right');
  });

  it('splits error spotter into words and checks typed correction', () => {
    const ex = {
      id: 't2',
      type: 'error_spotter' as const,
      source: 'tutor_pdf' as const,
      prompt: 'Spot error',
      explanation: 'exp',
      segments: ['The figure of', 'students', 'rose.'],
      errorIndex: 0,
      correctedSegment: 'The figure for',
    };
    const words = splitErrorSpotterToWords(ex.segments, ex.errorIndex);
    expect(words.length).toBe(5);
    expect(words[2]?.text).toBe('of');
    expect(words[2]?.isErrorWord).toBe(true);

    // Accepts full corrected segment or just the changed word
    expect(checkErrorSpotter(ex, 0, 'The figure for').isCorrect).toBe(true);
    expect(checkErrorSpotter(ex, 0, 'for').isCorrect).toBe(true);
    expect(checkErrorSpotter(ex, 0, 'in').isCorrect).toBe(false);
    expect(checkErrorSpotter(ex, 1, 'for').isCorrect).toBe(false);
  });

  it('checks chip builder with punctuation joining', () => {
    expect(joinChips(['Overall,', 'sales', 'rose', '.'])).toBe(
      'Overall, sales rose.',
    );
    const res = checkChipBuilder(
      {
        id: 't3',
        type: 'chip_builder',
        source: 'tutor_pdf',
        prompt: 'Build',
        explanation: 'exp',
        chips: ['Writing', 'accounted for', '42%.'],
        acceptedSentences: ['Writing accounted for 42%.'],
      },
      ['Writing', 'accounted for', '42%.'],
    );
    expect(res.isCorrect).toBe(true);
  });

  it('checks gap fill with accepted synonyms and forgiving whitespace', () => {
    const ex = {
      id: 't4',
      type: 'gap_fill' as const,
      source: 'tutor_pdf' as const,
      prompt: 'Fill',
      explanation: 'exp',
      sentenceWithGap: 'Sales ___ 45%.',
      inputMode: 'type' as const,
      acceptedAnswers: ['accounted for', 'made up'],
    };
    expect(checkGapFill(ex, '  Accounted for  ').isCorrect).toBe(true);
    expect(checkGapFill(ex, 'MADE UP').isCorrect).toBe(true);
    expect(checkGapFill(ex, 'accounted of').isCorrect).toBe(false);
  });

  it('formats open write prompt cleanly for chat review', () => {
    const out = formatOpenWriteForChat({
      lessonTitle: 'Урок 1.1',
      prompt: 'Write overview',
      taskInstruction: 'No numbers',
      userText: 'Overall, sales rose.',
      modelAnswer: 'Overall, sales increased steadily.',
    });
    expect(out).toContain('Урок 1.1');
    expect(out).toContain('Overall, sales rose.');
    expect(out).toContain('Overall, sales increased steadily.');
  });
});
