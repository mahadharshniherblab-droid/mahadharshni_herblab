import { forwardRef, useState } from 'react';
import { imageCandidates, MEDIA } from '../lib/media.js';

const placeholder = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300"><rect width="300" height="300" fill="#f7f1e6"/><path d="M95 170c0-65 70-80 110-75-5 65-35 100-90 90m0 20 65-80" fill="none" stroke="#9a7e3b" stroke-width="8"/><text x="150" y="250" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#323d25">Herblab</text></svg>');

// Keying the inner component resets failed sources whenever the image changes.
const ImageAttempt = forwardRef(function ImageAttempt({ sources, onError, ...props }, ref) {
  const [index, setIndex] = useState(0);
  return <img {...props} ref={ref} src={sources[index]} onError={(event) => {
    if (index < sources.length - 1) setIndex(index + 1);
    onError?.(event);
  }} />;
});

export default forwardRef(function SafeImage({ src, fallbacks = [], ...props }, ref) {
  const sources = imageCandidates([src, ...fallbacks, MEDIA + 'logo.png', placeholder]);
  return <ImageAttempt key={JSON.stringify(sources)} {...props} sources={sources} ref={ref} />;
});
