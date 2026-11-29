'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ChartPeriod, ScoreHistoryPoint } from '../types/scoring';

interface ScoreTrendChartProps {
  points: ScoreHistoryPoint[];
  period: ChartPeriod;
  onPeriodChange: (period: ChartPeriod) => void;
}

const CHART_LEFT = 46;
const CHART_RIGHT = 576;
const CHART_TOP = 16;
const CHART_BOTTOM = 188;
const CHART_HEIGHT = CHART_BOTTOM - CHART_TOP;
const CHART_WIDTH = CHART_RIGHT - CHART_LEFT;

function scoreToY(score: number): number {
  const clamped = Math.min(1000, Math.max(0, score));
  return CHART_BOTTOM - (clamped / 1000) * CHART_HEIGHT;
}

function selectTickIndices(count: number, maxTicks = 5): number[] {
  if (count <= 0) return [];
  if (count <= maxTicks) {
    return Array.from({ length: count }, (_, idx) => idx);
  }
  const indices = new Set<number>([0, count - 1]);
  const step = (count - 1) / (maxTicks - 1);
  for (let i = 1; i < maxTicks - 1; i += 1) {
    indices.add(Math.round(i * step));
  }
  return Array.from(indices).sort((a, b) => a - b);
}

export function ScoreTrendChart({
  points,
  period,
  onPeriodChange,
}: ScoreTrendChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const coords = useMemo(() => {
    if (points.length === 0) return [];
    if (points.length === 1) {
      return [
        {
          x: CHART_LEFT + CHART_WIDTH / 2,
          y: scoreToY(points[0].score),
          point: points[0],
        },
      ];
    }
    const usableLeft = CHART_LEFT + 14;
    const usableRight = CHART_RIGHT - 12;
    const span = usableRight - usableLeft;

    return points.map((point, index) => ({
      x: usableLeft + (index / (points.length - 1)) * span,
      y: scoreToY(point.score),
      point,
    }));
  }, [points]);

  const activeIndex =
    hoveredIndex !== null && hoveredIndex < coords.length
      ? hoveredIndex
      : coords.length - 1;
  const activeCoord = coords.length > 0 ? coords[activeIndex] : null;

  const polylinePoints = coords.map((c) => `${c.x},${c.y}`).join(' ');
  const areaPath =
    coords.length >= 2
      ? `M ${coords[0].x} ${coords[0].y} ` +
        coords
          .slice(1)
          .map((c) => `L ${c.x} ${c.y}`)
          .join(' ') +
        ` L ${coords[coords.length - 1].x} ${CHART_BOTTOM} L ${coords[0].x} ${CHART_BOTTOM} Z`
      : '';

  const tickIndices = useMemo(
    () => selectTickIndices(coords.length, 5),
    [coords.length]
  );

  const pillX = activeCoord
    ? Math.min(CHART_RIGHT - 48, Math.max(CHART_LEFT, activeCoord.x - 23))
    : CHART_LEFT;
  const pillY = activeCoord
    ? Math.max(2, activeCoord.y - 34)
    : 10;

  return (
    <div className="lg:col-span-7 bg-white rounded-3xl p-5 sm:p-6 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] border border-[#ECE8D9] flex flex-col justify-between">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#D8F1C4] text-[#1E824C] flex items-center justify-center shrink-0">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <line x1="18" y1="20" x2="18" y2="10" />
              <line x1="12" y1="20" x2="12" y2="4" />
              <line x1="6" y1="20" x2="6" y2="14" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#0B3844]">
              Perkembangan Skor
            </h3>
            {activeCoord && (
              <p className="text-[11px] font-medium text-[#5A7178]">
                {activeCoord.point.fullLabel} • Skor{' '}
                <strong className="text-[#0B3844]">
                  {activeCoord.point.score}
                </strong>{' '}
                (Grade {activeCoord.point.grade})
              </p>
            )}
          </div>
        </div>

        <div className="relative inline-flex items-center">
          <select
            aria-label="Pilih rentang waktu perkembangan skor"
            value={period}
            onChange={(e) => {
              setHoveredIndex(null);
              onPeriodChange(e.target.value as ChartPeriod);
            }}
            className="appearance-none min-h-[44px] border border-gray-200 rounded-full bg-white text-xs font-bold text-[#0B3844] pl-4 pr-9 py-2 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#1E824C]/30 cursor-pointer"
          >
            <option value="30d">30 Hari Terakhir</option>
            <option value="14d">14 Hari Terakhir</option>
            <option value="7d">7 Hari Terakhir</option>
          </select>
          <svg
            className="w-3.5 h-3.5 text-[#0B3844] absolute right-3.5 pointer-events-none"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>

      {/* Chart or Empty State */}
      {coords.length === 0 ? (
        <div className="flex-1 min-h-[210px] rounded-2xl bg-[#FAF8EF] border border-dashed border-[#D8DDD7] p-6 flex flex-col items-center justify-center text-center">
          <div className="w-11 h-11 rounded-full bg-[#E6F5E5] text-[#1E824C] flex items-center justify-center mb-3">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          </div>
          <p className="text-sm font-extrabold text-[#0B3844]">
            Belum ada riwayat skor untuk periode ini
          </p>
          <p className="text-xs text-[#5A7178] mt-1 max-w-sm leading-relaxed">
            Grafik perkembangan akan terisi otomatis dari riwayat Daily Closing
            berstatus CLOSED pada periode yang dipilih.
          </p>
          <Link
            href="/daily-closing"
            className="mt-4 min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#0B3844] hover:bg-[#082A33] text-white text-xs font-bold transition"
          >
            Catat Daily Closing ›
          </Link>
        </div>
      ) : (
        <div className="relative w-full pt-2">
          <svg
            viewBox="0 0 600 220"
            role="img"
            aria-label="Grafik garis perkembangan Health Score"
            className="w-full h-52 overflow-visible"
          >
            <defs>
              <linearGradient id="scoreAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2E8B57" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#2E8B57" stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {/* Y-Axis Labels & Horizontal Grid Lines */}
            <g className="text-[11px] font-semibold fill-[#5A7178]">
              <text x="0" y="20">
                1.000
              </text>
              <line
                x1={CHART_LEFT}
                y1={scoreToY(1000)}
                x2={CHART_RIGHT + 9}
                y2={scoreToY(1000)}
                stroke="#EEF1EE"
                strokeWidth="1"
              />

              <text x="12" y={scoreToY(750) + 4}>
                750
              </text>
              <line
                x1={CHART_LEFT}
                y1={scoreToY(750)}
                x2={CHART_RIGHT + 9}
                y2={scoreToY(750)}
                stroke="#EEF1EE"
                strokeWidth="1"
              />

              <text x="12" y={scoreToY(500) + 4}>
                500
              </text>
              <line
                x1={CHART_LEFT}
                y1={scoreToY(500)}
                x2={CHART_RIGHT + 9}
                y2={scoreToY(500)}
                stroke="#EEF1EE"
                strokeWidth="1"
              />

              <text x="12" y={scoreToY(250) + 4}>
                250
              </text>
              <line
                x1={CHART_LEFT}
                y1={scoreToY(250)}
                x2={CHART_RIGHT + 9}
                y2={scoreToY(250)}
                stroke="#EEF1EE"
                strokeWidth="1"
              />

              <text x="26" y={CHART_BOTTOM + 4}>
                0
              </text>
              <line
                x1={CHART_LEFT}
                y1={CHART_BOTTOM}
                x2={CHART_RIGHT + 9}
                y2={CHART_BOTTOM}
                stroke="#DCE2DC"
                strokeWidth="1.2"
              />
            </g>

            {/* Area Fill */}
            {coords.length >= 2 && (
              <path d={areaPath} fill="url(#scoreAreaGrad)" />
            )}

            {/* Trend Line */}
            {coords.length >= 2 && (
              <polyline
                fill="none"
                stroke="#1E7E48"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={polylinePoints}
              />
            )}

            {/* Data Points */}
            {coords.map((coord, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <g
                  key={coord.point.date}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onClick={() => setHoveredIndex(idx)}
                >
                  <circle cx={coord.x} cy={coord.y} r="14" fill="transparent" />
                  <circle
                    cx={coord.x}
                    cy={coord.y}
                    r={isSelected ? 5 : 4}
                    fill={isSelected ? '#1E7E48' : '#FFFFFF'}
                    stroke="#1E7E48"
                    strokeWidth="2.2"
                  />
                </g>
              );
            })}

            {/* Highlight Pill at Active/Latest Point */}
            {activeCoord && (
              <g transform={`translate(${pillX}, ${pillY})`}>
                <rect
                  x="0"
                  y="0"
                  width="46"
                  height="24"
                  rx="12"
                  fill="#1E7E48"
                />
                <text
                  x="23"
                  y="16"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="11"
                  fontWeight="800"
                >
                  {activeCoord.point.score}
                </text>
              </g>
            )}

            {/* X-Axis Date Labels */}
            <g
              className="text-[11px] font-semibold fill-[#10343E]"
              textAnchor="middle"
            >
              {tickIndices.map((idx) => (
                <text key={coords[idx].point.date} x={coords[idx].x} y="210">
                  {coords[idx].point.shortLabel}
                </text>
              ))}
            </g>
          </svg>
        </div>
      )}
    </div>
  );
}
