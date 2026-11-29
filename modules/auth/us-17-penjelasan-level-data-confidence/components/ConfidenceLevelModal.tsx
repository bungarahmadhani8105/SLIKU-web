'use client';

import React, { useEffect } from 'react';
import { ConfidenceLadderCode } from '../types/confidence';
import { CONFIDENCE_LEVEL_MASTER } from '../utils/creditScoringViewModel';

interface ConfidenceLevelModalProps {
  isOpen: boolean;
  activeLevel: ConfidenceLadderCode;
  onClose: () => void;
}

export function ConfidenceLevelModal({
  isOpen,
  activeLevel,
  onClose,
}: ConfidenceLevelModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confidence-modal-title"
      className="fixed inset-0 z-50 bg-[#2A3C37]/45 backdrop-blur-[1px] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-[440px] rounded-[28px] p-6 sm:p-7 shadow-[0_25px_50px_-12px_rgba(10,45,57,0.35)] relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle Corner Foliage Accent Top-Right */}
        <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full bg-[#DCEFD8]/70 pointer-events-none" />

        {/* Modal Header */}
        <div className="flex items-center justify-between gap-3 mb-4 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#DDF0D8] text-[#1E824C] flex items-center justify-center shrink-0">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="16" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12.01" y2="8" />
              </svg>
            </div>
            <h2
              id="confidence-modal-title"
              className="text-lg sm:text-xl font-extrabold text-[#0B3844] tracking-tight"
            >
              Mengenal Level Confidence
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#0B3844] hover:bg-gray-100 rounded-full transition cursor-pointer"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Intro Paragraph */}
        <p className="text-xs sm:text-sm text-[#10343E] leading-relaxed mb-5 relative z-10">
          Confidence menunjukkan tingkat kepercayaan terhadap kelengkapan dan
          kualitas data usaha yang digunakan dalam analisis.
        </p>

        {/* Confidence Levels C1 - C4 */}
        <div className="space-y-3 relative z-10">
          {CONFIDENCE_LEVEL_MASTER.map((item) => {
            const isActive = item.code === activeLevel;
            return (
              <div
                key={item.code}
                className={`flex items-center gap-3.5 rounded-2xl p-2.5 transition ${
                  isActive
                    ? 'bg-[#E6F5E5] border border-[#84C488]'
                    : 'border border-transparent'
                }`}
              >
                <div
                  className={`w-12 h-11 rounded-xl flex items-center justify-center font-extrabold text-sm shrink-0 ${item.badgeBgClass} ${item.badgeTextClass}`}
                >
                  {item.code}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-extrabold text-[#0B3844] leading-tight">
                      {item.title}
                    </h3>
                    {isActive && (
                      <span className="text-[10px] font-extrabold bg-[#1E824C] text-white px-2 py-0.5 rounded-full">
                        Level Saat Ini
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#5A7178] mt-0.5 leading-snug">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 my-5 relative z-10" />

        {/* Primary CTA: Mengerti */}
        <button
          type="button"
          onClick={onClose}
          className="w-full min-h-[44px] bg-[#177A57] hover:bg-[#115F43] text-white font-bold text-sm py-3.5 px-6 rounded-xl transition shadow-sm relative z-10 cursor-pointer"
        >
          Mengerti
        </button>
      </div>
    </div>
  );
}
