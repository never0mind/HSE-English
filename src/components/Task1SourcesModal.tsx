import { useEffect } from 'react';
import { ExternalLink, FileText, Globe, X } from 'lucide-react';

interface Props {
  onClose: () => void;
}

const HSE_LINKS = [
  {
    title: 'Демоверсия и образцы НЭ ВШЭ',
    url: 'https://lang.hse.ru/ciele/demo',
    note: 'Официальный формат экзамена и реальные примеры заданий.',
  },
  {
    title: 'Структура и правила экзамена',
    url: 'https://lang.hse.ru/ciele/exam',
    note: 'Регламент, тайминг и требования к письменной части.',
  },
  {
    title: 'Документы и критерии оценивания',
    url: 'https://lang.hse.ru/ciele/docs',
    note: 'Официальные спецификации и шкалы оценивания.',
  },
];

const IELTS_BANK_LINKS = [
  {
    title: 'IELTS.org: Writing Test Resources',
    url: 'https://ielts.org/take-a-test/preparation-resources/writing-test-resources',
    note: 'Официальные образцы заданий от разработчиков экзамена.',
  },
  {
    title: 'IELTS Liz: Task 1 по всем типам графиков',
    url: 'https://ieltsliz.com/ielts-writing-task-1-lessons-and-tips/',
    note: 'Line, Bar, Pie, Table, Mixed, Process и Map с условиями и разборами.',
  },
  {
    title: 'IELTS Mentor: база графиков с ответами',
    url: 'https://www.ielts-mentor.com/writing-sample/academic-writing-task-1',
    note: 'Десятки готовых графиков с картинками, условиями и эталонами.',
  },
  {
    title: 'IELTS Online Tests',
    url: 'https://ieltsonlinetests.com/',
    note: 'Полноценные тренировочные варианты в экзаменационном формате.',
  },
];

const LOCAL_PDF_GUIDE = [
  {
    file: 'Graphs.pdf (4 стр.)',
    note: '8 готовых графиков с условиями и эталонами: стр. 1 Bar и Pie, стр. 2 Line с прогнозом и Table, стр. 3 Process и Map, стр. 4 Process и Mixed.',
  },
  {
    file: 'Материалы репетитора (в твоих вложениях чата)',
    note: 'Памятка по Task 1 (стр. 25-26: Online marketplaces и Birthday posts + Pie chart) и чек-лист критериев.',
  },
  {
    file: 'Graph description Checklist.pdf (2 стр., папка HSE_Study/English)',
    note: 'Чек-лист всех 4 критериев проверки перед сдачей Task 1.',
  },
  {
    file: 'Mock_Independent English Exam_Final_additional tasks.pdf (папка Downloads)',
    note: 'Дополнительные тренировочные варианты в формате НЭ ВШЭ.',
  },
];

export function Task1SourcesModal({ onClose }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Банк графиков и источники"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-t-3xl sm:rounded-2xl w-full max-w-xl max-h-[88dvh] flex flex-col overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 pt-4 pb-3 border-b border-slate-200 flex items-center justify-between gap-2 shrink-0">
          <h2 className="text-base font-bold text-slate-900 min-w-0 truncate">
            Банк графиков и источники (Task 1)
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="min-w-10 min-h-10 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 flex items-center justify-center shrink-0"
            aria-label="Закрыть"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto flex-1 min-h-0 overscroll-contain safe-bottom space-y-5">
          <section className="space-y-2">
            <h3 className="text-xs font-bold text-blue-900 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              Официальный экзамен ВШЭ (НЭ)
            </h3>
            <div className="space-y-2">
              {HSE_LINKS.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl border border-slate-200 bg-slate-50/70 hover:border-blue-300 p-3 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900">
                      {item.title}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5 leading-snug">
                    {item.note}
                  </p>
                </a>
              ))}
            </div>
          </section>

          <section className="space-y-2">
            <h3 className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              Открытые банки реальных графиков IELTS (картинка + условие)
            </h3>
            <div className="space-y-2">
              {IELTS_BANK_LINKS.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl border border-slate-200 bg-slate-50/70 hover:border-emerald-300 p-3 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900">
                      {item.title}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5 leading-snug">
                    {item.note}
                  </p>
                </a>
              ))}
            </div>
          </section>

          <section className="space-y-2">
            <h3 className="text-xs font-bold text-indigo-900 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
              Твои локальные PDF (HSE_Study/English и Downloads)
            </h3>
            <div className="space-y-2">
              {LOCAL_PDF_GUIDE.map((item) => (
                <div
                  key={item.file}
                  className="rounded-xl border border-slate-200 bg-white p-3 space-y-0.5"
                >
                  <div className="text-xs font-bold text-slate-900">
                    {item.file}
                  </div>
                  <p className="text-xs text-slate-600 leading-snug">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
