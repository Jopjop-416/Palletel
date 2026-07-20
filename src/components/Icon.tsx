import React from 'react';
import { cn } from '../utils/helpers';

interface IconProps {
  name: string;
  className?: string;
  filled?: boolean;
}

export function Icon({ name, className, filled = false }: IconProps) {
  return (
    <span 
      className={cn(
        "material-symbols-outlined", 
        filled && "icon-filled",
        className
      )}
      style={{
        fontVariationSettings: filled ? "'FILL' 1" : "'FILL' 0"
      }}
    >
      {name}
    </span>
  );
}
