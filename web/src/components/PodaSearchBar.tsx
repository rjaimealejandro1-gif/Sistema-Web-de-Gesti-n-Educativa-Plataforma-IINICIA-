'use client';

import React from 'react';
import { Search, ArrowRight } from 'lucide-react';

interface PodaSearchBarProps {
  value: string;
  onChange: (val: string) => void;
  onSubmit?: (e: React.FormEvent) => void;
  placeholder?: string;
  buttonText?: string;
  className?: string;
  size?: 'default' | 'sm';
}

export const PodaSearchBar: React.FC<PodaSearchBarProps> = ({
  value,
  onChange,
  onSubmit,
  placeholder = 'Buscar diplomados en IA, ciberseguridad, gestión...',
  buttonText = 'EXPLORAR',
  className = '',
  size = 'default',
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(e);
    } else {
      window.location.href = `/cursos?q=${encodeURIComponent(value)}`;
    }
  };

  const isSmall = size === 'sm';

  return (
    <div className={`poda-wrap ${className}`} id="poda">
      <div className="poda-glow" />
      <div className="poda-darkBorderBg" />
      <div className="poda-white" />
      <div className="poda-border" />

      <form onSubmit={handleSubmit} className="poda-main" id="main">
        <Search className={`poda-search-icon ${isSmall ? 'w-4 h-4 left-3.5' : 'w-5 h-5 left-4'}`} />

        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`poda-input ${isSmall ? 'h-10 text-xs pl-10 pr-24' : 'h-14 text-sm pl-12 pr-32'}`}
        />

        <button
          type="submit"
          className={`poda-action-btn ${isSmall ? 'h-8 px-3 text-[11px]' : 'h-11 px-4 text-xs'}`}
        >
          <span>{buttonText}</span>
          <ArrowRight className={isSmall ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
        </button>
      </form>
    </div>
  );
};

export default PodaSearchBar;
