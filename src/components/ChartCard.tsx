import { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import type {
  BarChartData,
  ChartSpec,
  LineChartData,
  PieChartData,
  TableChartData,
} from '../types/curriculum';

function computeNiceMax(maxVal: number): number {
  if (maxVal <= 0) return 10;
  if (maxVal <= 4) return Math.ceil(maxVal * 2) / 2;
  if (maxVal <= 10) return Math.ceil(maxVal);
  if (maxVal <= 25) return Math.ceil(maxVal / 5) * 5;
  if (maxVal <= 100) return Math.ceil(maxVal / 10) * 10;
  const magnitude = Math.pow(10, Math.floor(Math.log10(maxVal)));
  return Math.ceil(maxVal / (magnitude / 2)) * (magnitude / 2);
}

function formatTick(val: number): string {
  return Number.isInteger(val) ? String(val) : val.toFixed(1);
}

function BarChartSvg({ data }: { data: BarChartData }) {
  const maxVal = Math.max(...data.items.map((i) => Math.max(0, i.value)), 1);
  const niceMax = computeNiceMax(maxVal);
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
        const tickVal = niceMax * ratio;
        return (
          <g key={ratio}>
            <line
              x1={padLeft}
              y1={y}
              x2={width - padRight}
              y2={y}
              className="stroke-slate-200"
              strokeDasharray={ratio === 0 ? undefined : '3 3'}
            />
            <text
              x={padLeft - 6}
              y={y + 4}
              textAnchor="end"
              fontSize="10"
              className="fill-slate-500"
            >
              {formatTick(tickVal)}
            </text>
          </g>
        );
      })}
      {data.items.map((item, idx) => {
        const clamped = Math.max(0, item.value);
        const barH = (clamped / niceMax) * plotH;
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
              className={item.highlight ? 'fill-blue-600' : 'fill-blue-400'}
            />
            {!data.hideValueLabels && (
              <text
                x={x + barW / 2}
                y={y - 5}
                textAnchor="middle"
                fontSize="11"
                fontWeight="600"
                className="fill-slate-900"
              >
                {item.value}
                {data.unit === '%' ? '%' : ''}
              </text>
            )}
            <text
              x={x + barW / 2}
              y={height - 14}
              textAnchor="middle"
              fontSize="10"
              className="fill-slate-600"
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
  const niceMax = computeNiceMax(maxVal);
  const width = 360;
  const height = 200;
  const padLeft = 36;
  const padRight = 18;
  const padTop = 22;
  const padBottom = 38;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const stepX =
    data.xLabels.length > 1 ? plotW / (data.xLabels.length - 1) : plotW;

  // Compute y-coordinates and resolve vertical label collisions at each X index
  const seriesPoints = data.series.map((s) =>
    s.values.map((v, idx) => ({
      x: padLeft + idx * stepX,
      y: padTop + plotH - (Math.max(0, v) / niceMax) * plotH,
      v,
    })),
  );

  // For each x index, sort series by y ascending (top to bottom) and offset overlapping labels
  const labelOffsets: number[][] = data.series.map(() =>
    new Array(data.xLabels.length).fill(-8),
  );

  if (!data.hidePointLabels && data.series.length > 1) {
    for (let xIdx = 0; xIdx < data.xLabels.length; xIdx++) {
      const col = seriesPoints
        .map((pts, sIdx) => ({ sIdx, y: pts[xIdx]?.y ?? 0 }))
        .sort((a, b) => a.y - b.y);
      for (let k = 1; k < col.length; k++) {
        const prev = col[k - 1];
        const curr = col[k];
        if (curr.y - prev.y < 16) {
          labelOffsets[prev.sIdx][xIdx] = -9;
          labelOffsets[curr.sIdx][xIdx] = 15;
        }
      }
    }
  }

  return (
    <div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto"
        role="img"
        aria-label={data.title}
      >
        {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
          const y = padTop + plotH * (1 - ratio);
          return (
            <g key={ratio}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                className="stroke-slate-200"
                strokeDasharray={ratio === 0 ? undefined : '3 3'}
              />
              <text
                x={padLeft - 6}
                y={y + 4}
                textAnchor="end"
                fontSize="10"
                className="fill-slate-500"
              >
                {formatTick(niceMax * ratio)}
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
              className="fill-slate-600"
            >
              {lbl}
            </text>
          );
        })}

        {data.series.map((s, sIdx) => {
          const pts = seriesPoints[sIdx];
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
                className="chart-series-vivid"
              />
              {pts.map((p, idx) => (
                <g key={idx}>
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r="3.5"
                    className="fill-white"
                    stroke={s.color}
                    strokeWidth="2"
                  />
                  {!data.hidePointLabels && (
                    <text
                      x={p.x}
                      y={p.y + labelOffsets[sIdx][idx]}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="600"
                      fill={s.color}
                      className="chart-series-vivid"
                    >
                      {p.v}
                    </text>
                  )}
                </g>
              ))}
            </g>
          );
        })}
      </svg>
      <div className="flex flex-wrap gap-3 justify-center mt-1">
        {data.series.map((s) => (
          <div
            key={s.name}
            className="flex items-center gap-1.5 text-xs text-slate-600"
          >
            <span
              className="w-2.5 h-2.5 rounded-full inline-block chart-series-vivid"
              style={{ backgroundColor: s.color }}
            />
            <span>{s.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PieChartSvg({ data }: { data: PieChartData }) {
  const total = data.items.reduce((sum, item) => sum + Math.max(0, item.value), 0) || 1;
  const cx = 76;
  const cy = 76;
  const r = 64;

  let startAngle = -Math.PI / 2;
  const slices = data.items.map((item) => {
    const fraction = Math.max(0, item.value) / total;
    const angle = fraction * Math.PI * 2;
    const endAngle = startAngle + angle;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const largeArc = angle > Math.PI ? 1 : 0;
    const d = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
    startAngle = endAngle;
    return { ...item, d };
  });

  return (
    <div className="flex items-center justify-center gap-5 py-1">
      <svg
        viewBox="0 0 152 152"
        className="w-36 h-36 shrink-0"
        role="img"
        aria-label={data.title}
      >
        {slices.map((slice) => (
          <path
            key={slice.label}
            d={slice.d}
            fill={slice.color}
            className="stroke-white chart-series-vivid"
            strokeWidth="2"
          />
        ))}
      </svg>
      <div className="space-y-2 text-xs">
        {data.items.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-xs shrink-0 chart-series-vivid"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-slate-700 font-medium">{item.label}</span>
            <span className="text-slate-900 font-semibold ml-auto pl-2">
              {item.value}%
            </span>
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
  if (chart.kind === 'pie') return <PieChartSvg data={chart} />;
  return <TableChartView data={chart} />;
}

export function ChartCard({ chart }: { chart: ChartSpec }) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!zoomed) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomed(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomed]);

  return (
    <>
      <div
        role="button"
        tabIndex={0}
        onClick={() => setZoomed(true)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setZoomed(true);
          }
        }}
        className="bg-white border border-slate-200 hover:border-blue-300 rounded-2xl p-3.5 shadow-xs cursor-pointer transition-colors"
        aria-label={`Увеличить график: ${chart.title}`}
      >
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="text-xs font-semibold text-slate-800 leading-snug">
            {chart.title}
          </div>
          <span className="shrink-0 p-1.5 rounded-lg text-slate-500 bg-slate-100">
            <Maximize2 className="w-3.5 h-3.5" />
          </span>
        </div>
        <ChartBody chart={chart} />
      </div>

      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={chart.title}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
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
