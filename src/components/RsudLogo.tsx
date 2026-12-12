import React from 'react';
import { LOGO_BASE64 } from '../assets/logoBase64';

interface RsudLogoProps {
  className?: string;
  alt?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const RsudLogo: React.FC<RsudLogoProps> = ({
  className = '',
  alt = 'Logo RSUD Siwa Pemkab Wajo',
  size = 'md'
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-16 h-16 sm:w-20 sm:h-20',
    lg: 'w-20 h-20 sm:w-24 sm:h-24',
    xl: 'w-28 h-28'
  };

  return (
    <img
      src={LOGO_BASE64}
      alt={alt}
      className={`object-contain flex-shrink-0 ${sizeClasses[size]} ${className}`}
      loading="eager"
      decoding="async"
    />
  );
};

