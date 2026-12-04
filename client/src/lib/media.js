// Product media can be a photo or a short video now that the dashboard has a
// single upload box. The file extension tells the slider which player to use.
const VIDEO_URL = /\.(mp4|webm|ogg|ogv|mov|m4v)(?:[?#].*)?$/i;

export const isVideoUrl = (url) => VIDEO_URL.test(String(url ?? ''));

// Base path for site images (logo, product photos). Matches the same file://
// vs. server check used elsewhere, so this still works when the built site is
// opened directly as a file instead of through a server.
export const MEDIA = location.protocol === 'file:' ? 'preview/site/media/' : '/media/';

export function mediaUrl(value) {
  const url = typeof value === 'string' ? value.trim() : '';
  return location.protocol === 'file:' && url.startsWith('/media/') ? 'preview/site' + url : url;
}

export const imageCandidates = (values) => [...new Set(values.map(mediaUrl).filter((url) => url && !isVideoUrl(url)))];

export async function validateImage(dataUrl) {
  const image = new Image();
  image.src = dataUrl;
  try {
    await image.decode();
    if (!image.naturalWidth || !image.naturalHeight) throw new Error();
  } catch {
    throw new Error('This image could not be opened. Please choose a valid JPG, PNG, WEBP or GIF.');
  }
}
