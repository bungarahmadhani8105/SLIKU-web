'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { CashflowPeriod, DailyCashflowPoint } from '../types/cashflow';
import {
  formatRupiahCompactAxis,
  formatRupiahId,
} from '../utils/cashflowCalculator';

interface SurplusTrendChartProps {
  period: CashflowPeriod;
  totalClosedCount: number;
  points: DailyCashflowPoint[];
  canRenderChart: boolean;
  onSwitchTo30d: () => void;
}

const CHART_LEFT = 62;
const CHART_RIGHT = 804;
const CHART_TOP = 20;
const CHART_BOTTOM = 186;
const CHART_HEIGHT = CHART_BOTTOM - CHART_TOP;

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

function computeNiceBounds(points: DailyCashflowPoint[]): {
  minVal: number;
  maxVal: number;
  ticks: number[];
} {
  let rawMin = 0;
  let rawMax = 0;

  for (const pt of points) {
    if (pt.dailySurplus < rawMin) rawMin = pt.dailySurplus;
    if (pt.dailySurplus > rawMax) rawMax = pt.dailySurplus;
  }

  if (rawMin === 0 && rawMax === 0) {
    return {
      minVal: 0,
      maxVal: 1_000_000,
      ticks: [1_000_000, 666_667, 333_333, 0],
    };
  }

  const paddingTop = rawMax > 0 ? Math.ceil(rawMax * 0.15) : 0;
  const paddingBottom = rawMin < 0 ? Math.ceil(Math.abs(rawMin) * 0.15) : 0;

  const maxVal = rawMax > 0 ? rawMax + paddingTop : 0;
  const minVal = rawMin < 0 ? rawMin - paddingBottom : 0;

  const span = Math.max(1, maxVal - minVal);
  const ticks = [
    maxVal,
    minVal + (span * 2) / 3,
    minVal + span / 3,
    minVal,
  ];

  return { minVal, maxVal, ticks };
}

export function SurplusTrendChart({
  period,
  totalClosedCount,
  points,
  canRenderChart,
  onSwitchTo30d,
}: SurplusTrendChartProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const periodLabel =
    period === '7d' ? '7 Hari Terakhir' : '30 Hari Terakhir';

  const { minVal, maxVal, ticks } = useMemo(
    () => computeNiceBounds(points),
    [points]
  );

  const valueToY = (value: number): number => {
    const span = Math.max(1, maxVal - minVal);
    return CHART_BOTTOM - ((value - minVal) / span) * CHART_HEIGHT;
  };

  const zeroY = valueToY(0);

  const coords = useMemo(() => {
    if (points.length < 2) return [];
    const usableLeft = CHART_LEFT + 12;
    const usableRight = CHART_RIGHT - 12;
    const spanX = usableRight - usableLeft;
    const spanVal = Math.max(1, maxVal - minVal);

    return points.map((point, index) => ({
      x: usableLeft + (index / (points.length - 1)) * spanX,
      y: CHART_BOTTOM - ((point.dailySurplus - minVal) / spanVal) * CHART_HEIGHT,
      point,
    }));
  }, [points, maxVal, minVal]);

  const activeIndex =
    selectedIndex !== null && selectedIndex < coords.length
      ? selectedIndex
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
        ` L ${coords[coords.length - 1].x} ${zeroY} L ${coords[0].x} ${zeroY} Z`
      : '';

  const tickIndices = useMemo(
    () => selectTickIndices(coords.length, 5),
    [coords.length]
  );

  const latestPillText = activeCoord
    ? formatRupiahId(activeCoord.point.dailySurplus)
    : '';
  const pillWidth = Math.max(82, latestPillText.length * 7.2 + 20);
  const pillX = activeCoord
    ? Math.min(
        CHART_RIGHT - pillWidth + 8,
        Math.max(CHART_LEFT, activeCoord.x - pillWidth / 2)
      )
    : CHART_LEFT;
  const pillY = activeCoord ? Math.max(2, activeCoord.y - 36) : 10;

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-[0_4px_20px_-2px_rgba(11,56,68,0.06)] border border-[#ECE8D9]">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#E5F3E2] text-[#1E824C] flex items-center justify-center shrink-0">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
              <polyline points="17 6 23 6 23 12" />
            </svg>
          </div>
          <h2 className="text-base sm:text-lg font-extrabold text-[#0B3844]">
            Tren Surplus Kas {periodLabel}
          </h2>
        </div>

        {canRenderChart && activeCoord && (
          <span className="text-xs font-semibold text-[#5A7178]">
            Ketuk atau arahkan kursor ke titik untuk rincian harian
          </span>
        )}
      </div>

      {/* Empty States */}
      {totalClosedCount < 2 ? (
        <div className="rounded-2xl bg-[#FAF8EF] border border-dashed border-[#D8DDD7] px-6 py-10 text-center">
          <div className="w-12 h-12 rounded-full bg-[#E5F3E2] text-[#1E824C] flex items-center justify-center mx-auto mb-3">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          </div>
          <h3 className="text-base sm:text-lg font-extrabold text-[#0B3844]">
            Belum cukup data untuk menampilkan tren
          </h3>
          <p className="text-xs sm:text-sm text-[#5A7178] mt-1.5 max-w-md mx-auto leading-relaxed">
            Selesaikan minimal 2 Daily Closing agar tren arus kas dapat
            ditampilkan.
          </p>
          <Link
            href="/daily-closing"
            className="mt-5 min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0B3844] hover:bg-[#082A33] text-white text-sm font-bold transition shadow-sm"
          >
            <span>Mulai Daily Closing</span>
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </Link>
        </div>
      ) : points.length === 0 ? (
        <div className="rounded-2xl bg-[#FAF8EF] border border-dashed border-[#D8DDD7] px-6 py-10 text-center">
          <div className="w-12 h-12 rounded-full bg-[#E5F3E2] text-[#1E824C] flex items-center justify-center mx-auto mb-3">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </div>
          <h3 className="text-base sm:text-lg font-extrabold text-[#0B3844]">
            Belum ada data Daily Closing pada periode ini.
          </h3>
          <p className="text-xs sm:text-sm text-[#5A7178] mt-1.5 max-w-md mx-auto leading-relaxed">
            Coba pilih rentang waktu lain atau mulai catat Daily Closing baru.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            {period === '7d' && (
              <button
                type="button"
                onClick={onSwitchTo30d}
                className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-full border border-[#0B3844]/60 bg-white hover:bg-gray-50 text-[#0B3844] text-xs sm:text-sm font-bold transition cursor-pointer"
              >
                Lihat 30 Hari Terakhir
              </button>
            )}
            <Link
              href="/daily-closing"
              className="min-h-[44px] inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#0B3844] hover:bg-[#082A33] text-white text-xs sm:text-sm font-bold transition"
            >
              Mulai Daily Closing
            </Link>
          </div>
        </div>
      ) : !canRenderChart ? (
        <div className="rounded-2xl bg-[#FAF8EF] border border-dashed border-[#D8DDD7] px-6 py-10 text-center">
          <div className="w-12 h-12 rounded-full bg-[#E5F3E2] text-[#1E824C] flex items-center justify-center mx-auto mb-3">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          </div>
          <h3 className="text-base sm:text-lg font-extrabold text-[#0B3844]">
            Belum cukup data untuk menampilkan tren
          </h3>
          <p className="text-xs sm:text-sm text-[#5A7178] mt-1.5 max-w-md mx-auto leading-relaxed">
            Baru terdapat 1 catatan Daily Closing pada periode {periodLabel.toLowerCase()}. Selesaikan minimal 2 Daily Closing agar tren arus kas dapat ditampilkan.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            {period === '7d' && (
              <button
                type="button"
                onClick={onSwitchTo30d}
                className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-full border border-[#0B3844]/60 bg-white hover:bg-gray-50 text-[#0B3844] text-xs sm:text-sm font-bold transition cursor-pointer"
              >
                Lihat 30 Hari Terakhir
              </button>
            )}
            <Link
              href="/daily-closing"
              className="min-h-[44px] inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#0B3844] hover:bg-[#082A33] text-white text-xs sm:text-sm font-bold transition"
            >
              Mulai Daily Closing
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Interactive Selected Point Tooltip Panel */}
          {activeCoord && (
            <div
              role="status"
              aria-live="polite"
              className="rounded-2xl bg-[#FAF8EF] border border-[#E6E2D3] px-4 py-3 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs"
            >
              <div>
                <p className="text-[#5A7178] font-medium">Tanggal</p>
                <p className="font-extrabold text-[#0B3844] mt-0.5">
                  {activeCoord.point.fullLabel}
                </p>
              </div>
              <div>
                <p className="text-[#5A7178] font-medium">Pemasukan</p>
                <p className="font-extrabold text-[#0B3844] mt-0.5 tabular-nums">
                  {formatRupiahId(activeCoord.point.totalIncome)}
                </p>
              </div>
              <div>
                <p className="text-[#5A7178] font-medium">Pengeluaran</p>
                <p className="font-extrabold text-[#0B3844] mt-0.5 tabular-nums">
                  {formatRupiahId(activeCoord.point.totalExpense)}
                </p>
              </div>
              <div>
                <p className="text-[#5A7178] font-medium">Surplus Kas</p>
                <p
                  className={`font-extrabold mt-0.5 tabular-nums ${
                    activeCoord.point.dailySurplus >= 0
                      ? 'text-[#1E824C]'
                      : 'text-[#B93829]'
                  }`}
                >
                  {formatRupiahId(activeCoord.point.dailySurplus)}
                </p>
              </div>
            </div>
          )}

          {/* SVG Line Chart */}
          <div className="w-full pt-1">
            <svg
              viewBox="0 0 820 230"
              role="img"
              aria-label={`Grafik garis ${periodLabel}`}
              className="w-full h-56 overflow-visible"
            >
              <defs>
                <linearGradient
                  id="surplusAreaGrad"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#278552" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#278552" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              {/* Y-Axis Labels & Horizontal Grid Lines */}
              <g className="text-xs font-semibold fill-[#5A7178]">
                {ticks.map((tickVal, idx) => {
                  const y = valueToY(tickVal);
                  const isZero = Math.abs(tickVal) < 1;
                  return (
                    <g key={`${idx}-${tickVal}`}>
                      <text x="0" y={y + 4}>
                        {formatRupiahCompactAxis(tickVal)}
                      </text>
                      <line
                        x1={CHART_LEFT}
                        y1={y}
                        x2={CHART_RIGHT + 6}
                        y2={y}
                        stroke={isZero ? '#DCE2DC' : '#EFF2EF'}
                        strokeWidth={isZero ? '1.3' : '1'}
                      />
                    </g>
                  );
                })}
              </g>

              {/* Zero baseline if minVal < 0 and 0 isn't already a tick */}
              {minVal < 0 && maxVal > 0 && (
                <line
                  x1={CHART_LEFT}
                  y1={zeroY}
                  x2={CHART_RIGHT + 6}
                  y2={zeroY}
                  stroke="#94A3B8"
                  strokeDasharray="4 4"
                  strokeWidth="1"
                />
              )}

              {/* Area Under Trend Line */}
              <path d={areaPath} fill="url(#surplusAreaGrad)" />

              {/* Trend Line */}
              <polyline
                fill="none"
                stroke="#1E7E48"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={polylinePoints}
              />

              {/* Data Point Dots */}
              {coords.map((coord, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <g
                    key={coord.point.date}
                    className="cursor-pointer"
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={() => setSelectedIndex(idx)}
                  >
                    <circle
                      cx={coord.x}
                      cy={coord.y}
                      r="16"
                      fill="transparent"
                    />
                    <circle
                      cx={coord.x}
                      cy={coord.y}
                      r={isSelected ? 6 : 4}
                      fill={isSelected ? '#FFFFFF' : '#FFFFFF'}
                      stroke="#1E7E48"
                      strokeWidth={isSelected ? 3 : 2.2}
                    />
                  </g>
                );
              })}

              {/* Floating Value Pill */}
              {activeCoord && (
                <g transform={`translate(${pillX}, ${pillY})`}>
                  <rect
                    x="0"
                    y="0"
                    width={pillWidth}
                    height="28"
                    rx="14"
                    fill={
                      activeCoord.point.dailySurplus >= 0
                        ? '#1E824C'
                        : '#B93829'
                    }
                  />
                  <text
                    x={pillWidth / 2}
                    y="18"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="11.5"
                    fontWeight="800"
                  >
                    {latestPillText}
                  </text>
                </g>
              )}

              {/* X-Axis Date Labels */}
              <g
                className="text-xs font-semibold fill-[#10343E]"
                textAnchor="middle"
              >
                {tickIndices.map((idx) => (
                  <text key={coords[idx].point.date} x={coords[idx].x} y="212">
                    {coords[idx].point.shortLabel}
                  </text>
                ))}
              </g>
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}
