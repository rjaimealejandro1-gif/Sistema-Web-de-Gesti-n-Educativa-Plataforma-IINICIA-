'use client';

import React, { useState } from 'react';

interface StarRatingProps {
  initialRating?: number;
  readOnly?: boolean;
  name?: string;
  size?: 'default' | 'sm';
  onChange?: (val: number) => void;
}

export const StarRating: React.FC<StarRatingProps> = ({
  initialRating = 5,
  readOnly = false,
  name = 'star-rating',
  size = 'default',
  onChange,
}) => {
  const [rating, setRating] = useState<number>(initialRating);

  const handleChange = (val: number) => {
    if (readOnly) return;
    setRating(val);
    if (onChange) onChange(val);
  };

  const idPrefix = `star-${name}-${Math.random().toString(36).substring(2, 6)}`;

  return (
    <div className={`rating ${size === 'sm' ? '[&>label]:text-lg' : '[&>label]:text-2xl'}`}>
      {[5, 4, 3, 2, 1].map((star) => (
        <React.Fragment key={star}>
          <input
            type="radio"
            id={`${idPrefix}-${star}`}
            name={idPrefix}
            value={star}
            checked={rating === star}
            disabled={readOnly}
            onChange={() => handleChange(star)}
          />
          <label
            htmlFor={`${idPrefix}-${star}`}
            title={`${star} estrellas`}
          />
        </React.Fragment>
      ))}
    </div>
  );
};

export default StarRating;
