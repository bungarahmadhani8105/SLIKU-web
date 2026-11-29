'use client';

import React from 'react';
import { RadarFactorScore } from '../types/confidence';

interface RadarAssessmentChartProps {
  factors: RadarFactorScore[];
  isRated: boolean;
}

const CENTER_X = 180;
const CENTER_Y = 138;
const MAX_RADIUS = 88;
const LEVELS = [1, 0.75, 0.5, 0.25];

function polarPoint(
  index: number,
  total: number,
  ratio: number
): { x: number; y: number } {
  const angle = -Math.PI / 2 + (index * 2 * Math.PI) / total;
  return {
    x: CENTER_X + MAX_RADIUS * ratio * Math.cos(angle),
    y: CENTER_Y + MAX_RADIUS * ratio * Math.sin(angle),
  };
}

function buildPolygonPoints(ratios: number[]): string {
  return ratios
    .map((ratio, idx) => {
      const pt = polarPoint(idx, ratios.length, ratio);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    })
    .join(' ');
}

export function RadarAssessmentChart({
  factors,
  isRated,
}: RadarAssessmentChartProps) {
  const total = factors.length;
  const normalizedRatios = factors.map((f) =>
    isRated ? Math.min(1, Math.max(0.08, f.score / 100)) : 0
  );

  const dataPolygon = buildPolygonPoints(normalizedRatios);

  const labelConfigs: {
    x: number;
    y: number;
    anchor: 'middle' | 'start' | 'end';
    lines: string[];
  }[] = [
    {
      x: CENTER_X,
      y: 18,
      anchor: 'middle',
      lines: ['Stabilitas', 'Omzet'],
    },
    {
      x: CENTER_X + MAX_RADIUS + 14,
      y: 106,
      anchor: 'start',
      lines: ['Profitabilitas'],
    },
    {
      x: CENTER_X + 62,
      y: 230,
      anchor: 'middle',
      lines: ['Disiplin', 'Pencatatan'],
    },
    {
      x: CENTER_X - 62,
      y: 230,
      anchor: 'middle',
      lines: ['Pertumbuhan', 'Usaha'],
    },
    {
      x: CENTER_X - MAX_RADIUS - 14,
      y: 102,
      anchor: 'end',
      lines: ['Kesehatan', 'Arus Kas'],
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center w-full">
      <svg
        viewBox="0 0 360 256"
        role="img"
        aria-label="Grafik radar 5 faktor penilaian kesehatan usaha"
        className="w-full max-w-[340px] h-60 overflow-visible"
      >
        {/* Concentric Pentagon Grids */}
        <g fill="none" stroke="#E1E8E2" strokeWidth="1.2">
          {LEVELS.map((lvl) => (
            <polygon
              key={lvl}
              points={buildPolygonPoints(Array(total).fill(lvl) as number[])}
              strokeDasharray={lvl === 0.5 ? '2 2' : undefined}
            />
          ))}
        </g>

        {/* Axis Spokes */}
        <g stroke="#E6ECE7" strokeWidth="1">
          {factors.map((factor, idx) => {
            const outer = polarPoint(idx, total, 1);
            return (
              <line
                key={factor.key}
                x1={CENTER_X}
                y1={CENTER_Y}
                x2={outer.x}
                y2={outer.y}
              />
            );
          })}
        </g>

        {/* Data Polygon & Vertex Dots */}
        {isRated ? (
          <>
            <polygon
              points={dataPolygon}
              fill="#2E8B57"
              fillOpacity="0.22"
              stroke="#1E824C"
              strokeWidth="2.2"
            />
            <g fill="#FFFFFF" stroke="#1E824C" strokeWidth="2.2">
              {normalizedRatios.map((ratio, idx) => {
                const pt = polarPoint(idx, total, ratio);
                return (
                  <circle
                    key={factors[idx].key}
                    cx={pt.x}
                    cy={pt.y}
                    r="4"
                  />
                );
              })}
            </g>
          </>
        ) : (
          <circle
            cx={CENTER_X}
            cy={CENTER_Y}
            r="5"
            fill="#E2E8E2"
            stroke="#94A3B8"
            strokeWidth="1.5"
          />
        )}

        {/* Axis Labels */}
        <g className="text-[11px] font-bold fill-[#10343E]">
          {labelConfigs.map((cfg, idx) => (
            <text
              key={factors[idx]?.key ?? idx}
              x={cfg.x}
              y={cfg.y}
              textAnchor={cfg.anchor}
            >
              {cfg.lines.map((line, lineIdx) => (
                <tspan
                  key={line}
                  x={cfg.x}
                  dy={lineIdx === 0 ? 0 : 13}
                >
                  {line}
                </tspan>
              ))}
            </text>
          ))}
        </g>
      </svg>
    </div>
  );
}
