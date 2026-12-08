import { useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import type {
  BarChartData,
  ChartSpec,
  LineChartData,
  TableChartData,
} from '../types/curriculum';

function BarChartSvg({ data }: { data: BarChartData }) {
  const maxVal = Math.max(...data.items.map((i) => i.value), 1);
  const niceMax = Math.ceil(maxVal / 10) * 10 || maxVal;
  const width = 360;
  const height = 185;
  const padLeft = 36;
  const padRight = 14;
  const padTop = 20;
  const padBottom = 38;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const barGap = 12;
  const barW = Math.min(
    46,
    (plotW - barGap * (data.items.length - 1)) / Math.max(data.items.length, 1),
  );
  const totalBarsW =
    barW * data.items.length + barGap * Math.max(data.items.length - 1, 0);
  const startX = padLeft + (plotW - totalBarsW) / 2;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-auto"
      role="img"
      aria-label={data.title}
    >
      {[0, 0.5, 1].map((ratio) => {
        const y = padTop + plotH * (1 - ratio);
        const tickVal = Math.round(niceMax * ratio);
        return (
          <g key={ratio}>
            <line
              x1={padLeft}
              y1={y}
              x2={width - padRight}
              y2={y}
              stroke="#E2E8F0"
              strokeDasharray={ratio === 0 ? undefined : '3 3'}
            />
            <text
              x={padLeft - 6}
              y={y + 4}
              textAnchor="end"
              fontSize="10"
              fill="#64748B"
            >
              {tickVal}
            </text>
          </g>
        );
      })}
      {data.items.map((item, idx) => {
        const barH = (item.value / niceMax) * plotH;
        const x = startX + idx * (barW + barGap);
        const y = padTop + plotH - barH;
        return (
          <g key={item.label}>
            <rect
              x={x}
              y={y}
              width={barW}
              height={Math.max(barH, 2)}
              rx={5}
              fill={item.highlight ? '#1D4ED8' : '#60A5FA'}
            />
            <text
              x={x + barW / 2}
              y={y - 5}
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              fill="#0F172A"
            >
              {item.value}
              {data.unit === '%' ? '%' : ''}
            </text>
            <text
              x={x + barW / 2}
              y={height - 14}
              textAnchor="middle"
              fontSize="10"
              fill="#475569"
            >
              {item.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function LineChartSvg({ data }: { data: LineChartData }) {
  const allVals = data.series.flatMap((s) => s.values);
  const maxVal = Math.max(...allVals, 1);
  const niceMax = Math.ceil(maxVal / 10) * 10 || maxVal;
  const width = 360;
  const height = 195;
  const padLeft = 36;
  const padRight = 18;
  const padTop = 20;
  const padBottom = 38;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const stepX =
    data.xLabels.length > 1 ? plotW / (data.xLabels.length - 1) : plotW;

  return (
    <div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto"
        role="img"
        aria-label={data.title}
      >
        {[0, 0.5, 1].map((ratio) => {
          const y = padTop + plotH * (1 - ratio);
          return (
            <g key={ratio}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke="#E2E8F0"
                strokeDasharray={ratio === 0 ? undefined : '3 3'}
              />
              <text
                x={padLeft - 6}
                y={y + 4}
                textAnchor="end"
                fontSize="10"
                fill="#64748B"
              >
                {Math.round(niceMax * ratio)}
              </text>
            </g>
          );
        })}

        {data.xLabels.map((lbl, idx) => {
          const x = padLeft + idx * stepX;
          return (
            <text
              key={lbl}
              x={x}
              y={height - 12}
              textAnchor="middle"
              fontSize="10"
              fill="#475569"
            >
              {lbl}
            </text>
          );
        })}

        {data.series.map((s) => {
          const pts = s.values.map((v, idx) => ({
            x: padLeft + idx * stepX,
            y: padTop + plotH - (v / niceMax) * plotH,
            v,
          }));
          const pathD = pts
            .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
            .join(' ');
          return (
            <g key={s.name}>
              <path
                d={pathD}
                fill="none"
                stroke={s.color}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {pts.map((p, idx) => (
                <g key={idx}>
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r="3.5"
                    fill="#FFFFFF"
                    stroke={s.color}
                    strokeWidth="2"
                  />
                  <text
                    x={p.x}
                    y={p.y - 7}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="600"
                    fill={s.color}
                  >
                    {p.v}
                  </text>
                </g>
              ))}
            </g>
          );
        })}
      </svg>
      <div className="flex flex-wrap gap-3 justify-center mt-1">
        {data.series.map((s) => (
          <div key={s.name} className="flex items-center gap-1.5 text-xs text-slate-600">
            <span
              className="w-2.5 h-2.5 rounded-full inline-block"
              style={{ backgroundColor: s.color }}
            />
            <span>{s.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TableChartView({ data }: { data: TableChartData }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse text-xs sm:text-sm">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50">
            {data.headers.map((h) => (
              <th key={h} className="py-2 px-2.5 font-semibold text-slate-700">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.rows.map((row, rIdx) => (
            <tr
              key={rIdx}
              className="border-b border-slate-100 last:border-none"
            >
              {row.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className={`py-2 px-2.5 ${
                    cIdx === 0 ? 'font-medium text-slate-800' : 'text-slate-600'
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ChartBody({ chart }: { chart: ChartSpec }) {
  if (chart.kind === 'bar') return <BarChartSvg data={chart} />;
  if (chart.kind === 'line') return <LineChartSvg data={chart} />;
  return <TableChartView data={chart} />;
}

export function ChartCard({ chart }: { chart: ChartSpec }) {
  const [zoomed, setZoomed] = useState(false);

  return (
    <>
      <div className="bg-white border border-slate-200 rounded-2xl p-3.5 shadow-xs">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <div className="text-xs font-semibold text-slate-800 leading-snug">
              {chart.title}
            </div>
            {chart.subtitle && (
              <div className="text-[11px] text-slate-500 mt-0.5">
                {chart.subtitle}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => setZoomed(true)}
            className="shrink-0 p-1.5 rounded-lg text-slate-400 hover:text-blue-700 hover:bg-blue-50 transition-colors"
            aria-label="Увеличить график"
            title="Увеличить график"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
        <ChartBody chart={chart} />
      </div>

      {zoomed && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setZoomed(false)}
        >
          <div
            className="bg-white rounded-2xl p-4 w-full max-w-lg shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  {chart.title}
                </h3>
                {chart.subtitle && (
                  <p className="text-xs text-slate-500 mt-0.5">
                    {chart.subtitle}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setZoomed(false)}
                className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200"
                aria-label="Закрыть"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <ChartBody chart={chart} />
          </div>
        </div>
      )}
    </>
  );
}
