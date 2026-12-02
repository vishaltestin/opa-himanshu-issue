import React from 'react';

type HighlightOptions = {
  highlightClass?: string;
  stripHtml?: boolean;
};

export function highlightText(
  text?: string,
  highlight?: string,
  options?: HighlightOptions
): React.ReactNode {
  if (!text) return null;

  let cleanedText = text;

  if (options?.stripHtml !== false) {
    cleanedText = cleanedText.replace(/<\/?[^>]+(>|$)/g, '');
  }

  if (!highlight) return cleanedText;

  const escapedHighlight = highlight.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escapedHighlight})`, 'gi');

  return cleanedText.split(regex).map((part, index) =>
    part.toLowerCase() === highlight.toLowerCase() ? (
      <span
        key={index}
        className={options?.highlightClass ?? 'text-[var(--wwf-secondry)] sm:text-[var(--wwf-primary)]'}
      >
        {part}
      </span>
    ) : (
      part
    )
  );
}
