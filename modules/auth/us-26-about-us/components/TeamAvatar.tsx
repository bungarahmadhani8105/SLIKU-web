'use client';

import React, { useState } from 'react';
import Image from 'next/image';

export interface TeamAvatarProps {
  name: string;
  role: string;
  initials: string;
  imageSrc: string;
}

/**
 * Avatar bulat rasio 1:1 untuk anggota tim dengan object-top agar wajah tidak terpotong,
 * serta fallback inisial apabila foto gagal dimuat.
 */
export function TeamAvatar({ name, role, initials, imageSrc }: TeamAvatarProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="w-[84px] h-[84px] shrink-0 aspect-square rounded-full border-2 border-dashed border-[#8DB596] p-1 mb-3.5 flex items-center justify-center">
      <div className="relative w-full h-full aspect-square rounded-full bg-[#EAEFE2] border border-[#E4E7DC] flex items-center justify-center overflow-hidden">
        {hasError ? (
          <span
            aria-label={`Inisial ${name}`}
            className="text-sm font-extrabold text-[#147053] select-none"
          >
            {initials}
          </span>
        ) : (
          <Image
            src={imageSrc}
            alt={`Foto ${name}, ${role}`}
            width={84}
            height={84}
            sizes="84px"
            loading="lazy"
            onError={() => setHasError(true)}
            className="w-full h-full aspect-square object-cover object-top"
          />
        )}
      </div>
    </div>
  );
}
