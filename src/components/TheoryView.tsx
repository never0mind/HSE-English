import {
  AlertTriangle,
  BookOpen,
  Check,
  Lightbulb,
  Scale,
  X,
} from 'lucide-react';
import type { LessonTheory } from '../types/curriculum';

export function TheoryView({ theory }: { theory: LessonTheory }) {
  return (
    <div className="space-y-4">
      {/* Blue Card: Logic & Analogy */}
      <section className="bg-blue-50 border border-blue-200/80 rounded-2xl p-4 space-y-2">
        <div className="flex items-center gap-2 text-blue-800 font-bold text-sm">
          <Lightbulb className="w-4 h-4 shrink-0" />
          Как это работает
        </div>
        <p className="text-[14px] text-slate-900 leading-relaxed">
          {theory.summary}
        </p>
      </section>

      {/* Emerald Cards: Vocabulary & Worked Examples */}
      <section className="space-y-2.5">
        <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm px-1">
          <BookOpen className="w-4 h-4 shrink-0" />
          Ключевые фразы и живые примеры
        </div>

        <div className="space-y-2.5">
          {theory.items.map((item, idx) => (
            <div
              key={idx}
              className="bg-white border border-emerald-200/80 rounded-2xl p-4 space-y-2 tactile-card"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-[15px] font-bold text-emerald-950">
                  {item.phrase}
                </span>
              </div>
              <p className="text-[13px] text-slate-800 leading-snug">
                {item.meaning}
              </p>
              <div className="bg-emerald-50/70 border border-emerald-100 rounded-xl px-3 py-2.5 space-y-1">
                <p className="text-[14px] font-medium text-slate-900 leading-snug">
                  {item.exampleEn}
                </p>
                <p className="text-[13px] text-emerald-900/90 leading-snug">
                  {item.exampleRu}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Indigo Card: Side-by-Side Comparison */}
      {theory.compare && (
        <section className="bg-indigo-50 border border-indigo-200/80 rounded-2xl p-4 space-y-3">
          <div className="flex items-center gap-2 text-indigo-900 font-bold text-sm">
            <Scale className="w-4 h-4 shrink-0" />
            {theory.compare.title}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="bg-white rounded-xl p-3 border border-indigo-100 space-y-1">
              <div className="text-xs font-bold text-indigo-700">
                {theory.compare.left.label}
              </div>
              <p className="text-[13px] text-slate-900 leading-snug">
                {theory.compare.left.example}
              </p>
            </div>
            <div className="bg-white rounded-xl p-3 border border-indigo-100 space-y-1">
              <div className="text-xs font-bold text-indigo-700">
                {theory.compare.right.label}
              </div>
              <p className="text-[13px] text-slate-900 leading-snug">
                {theory.compare.right.example}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Amber Card: Exam Trap (Wrong vs Right) */}
      <section className="bg-amber-50 border border-amber-200/90 rounded-2xl p-4 space-y-2.5">
        <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          Частая ошибка на экзамене
        </div>

        <div className="space-y-2">
          <div className="bg-rose-50 border border-rose-200 rounded-xl px-3 py-2 flex items-start gap-2 text-[13px] text-rose-950">
            <X className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <span className="line-through decoration-rose-400">
              {theory.trap.wrong}
            </span>
          </div>
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 flex items-start gap-2 text-[13px] text-emerald-950 font-medium">
            <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>{theory.trap.right}</span>
          </div>
        </div>

        <p className="text-[13px] text-amber-950 leading-snug">
          {theory.trap.why}
        </p>
      </section>
    </div>
  );
}
