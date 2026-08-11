import React, { useState } from 'react';

interface WatchImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  draggable?: boolean;
}

export const WatchImage: React.FC<WatchImageProps> = ({
  src,
  fallbackSrc = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
  alt,
  className = '',
  style = {},
  draggable = false,
}) => {
  const [imgSrc, setImgSrc] = useState<string>(() => {
    // If it's an ibb.co viewer link, transform or use fallback
    if (src.includes('ibb.co/') && !src.includes('i.ibb.co/')) {
      // In case ibb.co viewer URL is provided, fallbackSrc provides a direct image binary
      return fallbackSrc || src;
    }
    return src;
  });

  const [hasError, setHasError] = useState<boolean>(false);

  const handleError = () => {
    if (!hasError && fallbackSrc && imgSrc !== fallbackSrc) {
      setHasError(true);
      setImgSrc(fallbackSrc);
    }
  };

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      style={style}
      draggable={draggable}
      onError={handleError}
    />
  );
};
