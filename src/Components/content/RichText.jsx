import React from 'react';

const COLOR_MAP = {
  primary: {
    color: 'var(--sketch-primary)',
    textShadow: '0 0 8px rgba(0,240,255,0.5)',
  },
  secondary: {
    color: 'var(--sketch-secondary)',
    textShadow: '0 0 8px rgba(217,76,255,0.5)',
  },
  text: {
    color: 'var(--sketch-text)',
  },
};

/**
 * Componente reutilizable para renderizar texto enriquecido segmentado.
 * Cada segmento puede tener:
 *  - text: string
 *  - bold?: boolean
 *  - color?: 'primary' | 'secondary' | 'text'
 */
export default function RichText({ segments, className = '', style = {} }) {
  if (!segments || !Array.isArray(segments)) {
    return null;
  }

  return (
    <span className={className} style={style}>
      {segments.map((seg, i) => {
        const text = seg.text ?? '';
        const colorStyle = COLOR_MAP[seg.color] || (seg.color ? { color: seg.color } : null);

        if (seg.bold) {
          return (
            <strong key={i} style={colorStyle || COLOR_MAP.text}>
              {text}
            </strong>
          );
        }

        if (colorStyle) {
          return (
            <span key={i} style={colorStyle}>
              {text}
            </span>
          );
        }

        return <span key={i}>{text}</span>;
      })}
    </span>
  );
}
