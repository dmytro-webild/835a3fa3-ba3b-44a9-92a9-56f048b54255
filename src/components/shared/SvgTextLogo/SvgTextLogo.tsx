import React from 'react';

interface SvgTextLogoProps {
  text: string;
  className?: string;
  fontSize?: number;
  letterSpacing?: number;
}

export const SvgTextLogo: React.FC<SvgTextLogoProps> = ({
  text,
  className = '',
  fontSize = 32,
  letterSpacing = 2,
}) => {
  return (
    <svg
      viewBox={`0 0 ${text.length * fontSize} ${fontSize * 1.5}`}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <text
        x="0"
        y={fontSize}
        fontSize={fontSize}
        letterSpacing={letterSpacing}
        fill="currentColor"
        dominantBaseline="middle"
      >
        {text}
      </text>
    </svg>
  );
};
