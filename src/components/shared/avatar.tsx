'use client';

import { useState } from 'react';
import Image from 'next/image';
import { UserRound } from 'lucide-react';

export type AvatarThemeColor = 'gray' | 'primary' | 'blue' | 'green' | 'white';

interface AvatarProps {
  name: string;
  imageUrl?: string | null;
  size: number;
  themeColor?: AvatarThemeColor;
  imageClassName?: string;
}

const themeClasses: Record<AvatarThemeColor, string> = {
  gray: 'bg-gray-500 text-white',
  primary: 'bg-primary text-primary-foreground',
  blue: 'bg-pill-blue-normal text-white',
  green: 'bg-pill-green-normal text-white',
  white: 'bg-white text-gray-500',
};

export function Avatar({
  name,
  imageUrl,
  size,
  themeColor = 'gray',
  imageClassName = 'object-cover',
}: AvatarProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full ${themeClasses[themeColor]}`}
      style={{ width: size, height: size }}
    >
      {imageUrl && !imageFailed ? (
        <Image
          src={imageUrl}
          alt={`${name} avatar`}
          width={size}
          height={size}
          unoptimized
          onError={() => setImageFailed(true)}
          className={`h-full w-full ${imageClassName}`}
        />
      ) : (
        <UserRound aria-hidden="true" size={Math.round(size * 0.5)} />
      )}
    </span>
  );
}
