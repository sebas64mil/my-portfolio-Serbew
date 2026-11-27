import React from 'react';
import { getImageUrl } from '../../utils/imageRegistry';

export default function Card({ imageSrc, category, title, summary, className = '', featured = false }) {
  const resolvedSrc = getImageUrl(imageSrc);
  return (
    <div className={`sketch-card overflow-hidden text-left ${className}`}>
      {/* Image area: covers full top width, no outer margin */}
      <div className="w-full h-60 bg-gray-900/60 shrink-0">
        {resolvedSrc ? (
          <img src={resolvedSrc} alt={title} className="w-full h-full object-cover" />
        ) : (
          // Placeholder empty block that occupies space for future image
          <div className="w-full h-full bg-gray-900" />
        )}
      </div>

      {/* Content separated from image by padding */}
      <div className="p-6 pt-4">
        <div className="text-sm font-mono opacity-90">{category}</div>
        <h3 className={`font-sketch ${featured ? 'text-2xl' : 'text-lg'} mt-2`}>{title}</h3>
        <p className={`font-mono ${featured ? 'text-sm' : 'text-xs'} mt-3 text-(--sketch-text-dim) truncate`}>
          {summary}
        </p>
      </div>
    </div>
  );
}
