import { isVideoUrl, mediaUrl, MEDIA } from './media.js';
import { videoFor } from '../data/videos.js';

export function productMedia(product, id, lang = 'en') {
  // Card/detail photos are alternative covers, not additional gallery slides.
  const cover = (lang !== 'en' && product.images?.[lang]) || product.cardImage || product.images?.en;
  const gallery = (product.gallery ?? []).filter(Boolean);
  const sources = [cover, ...gallery];
  // Legacy products have one photo plus a demo. An explicit gallery is authoritative.
  if (!gallery.length && !product.hideDemoVideo) sources.push(videoFor(id));
  const unique = [...new Set(sources.filter(Boolean).map(mediaUrl))];
  if (!unique.length) unique.push(MEDIA + 'logo.png');
  return unique.map(src => ({ type: isVideoUrl(src) ? 'video' : 'image', src }));
}
