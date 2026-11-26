'use client';

import React from 'react';
import Link from 'next/link';

interface AnimatedButtonProps {
  children: React.ReactNode;
  variant?: 'blue' | 'orange';
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  size?: 'default' | 'sm';
}

export const AnimatedButton: React.FC<AnimatedButtonProps> = ({
  children,
  variant = 'blue',
  href,
  onClick,
  className = '',
  type = 'button',
  size = 'default',
}) => {
  const variantClass = variant === 'orange' ? 'animated-button-orange' : 'animated-button-blue';
  const sizeClass = size === 'sm' ? 'py-2 px-5 text-xs' : 'py-3 px-7 text-xs sm:text-sm';

  const ArrowSvg = ({ className }: { className: string }) => (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );

  const innerContent = (
    <>
      <ArrowSvg className="arr-2" />
      <span className="text">{children}</span>
      <span className="circle" />
      <ArrowSvg className="arr-1" />
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={`animated-button ${variantClass} ${sizeClass} ${className}`}
      >
        {innerContent}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`animated-button ${variantClass} ${sizeClass} ${className}`}
    >
      {innerContent}
    </button>
  );
};

export default AnimatedButton;
