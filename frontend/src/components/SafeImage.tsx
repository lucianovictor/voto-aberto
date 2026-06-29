'use client';

import { useState } from 'react';

interface Props {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
}

export default function SafeImage({ src, alt, className = '', style }: Props) {
  const [hidden, setHidden] = useState(false);

  if (hidden || !src) return null;

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      onError={() => setHidden(true)}
    />
  );
}
