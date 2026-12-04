// Uploads images and short videos to Cloudinary so the owner can change product
// photos from the admin dashboard without editing files.
import crypto from 'node:crypto';

const CLOUD = process.env.CLOUDINARY_CLOUD_NAME;
const KEY = process.env.CLOUDINARY_API_KEY;
const SECRET = process.env.CLOUDINARY_API_SECRET;
const FOLDER = process.env.CLOUDINARY_FOLDER ?? 'mahadharshni-herblab';

export const mediaConfigured = Boolean(CLOUD && KEY && SECRET);

const IMAGE_DATA_URL = /^data:(image\/(?:png|jpe?g|webp|gif));base64,([A-Za-z0-9+/=\s]+)$/;
const VIDEO_DATA_URL = /^data:(video\/(?:mp4|webm|quicktime|x-m4v|ogg));base64,([A-Za-z0-9+/=\s]+)$/;

const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
const MAX_VIDEO_BYTES = 40 * 1024 * 1024;

const bytesOf = (payload) => Math.floor((payload.length * 3) / 4);

async function uploadToCloudinary(dataUrl, kind) {
  const timestamp = Math.floor(Date.now() / 1000);
  const signature = crypto
    .createHash('sha1')
    .update(`folder=${FOLDER}&timestamp=${timestamp}${SECRET}`)
    .digest('hex');

  const form = new FormData();
  form.append('file', dataUrl);
  form.append('api_key', KEY);
  form.append('timestamp', String(timestamp));
  form.append('folder', FOLDER);
  form.append('signature', signature);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD}/${kind}/upload`, { method: 'POST', body: form });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw Object.assign(new Error(body?.error?.message ?? `Cloudinary upload failed (${res.status})`), { status: 502 });
  }
  if (typeof body.secure_url !== 'string' || !body.secure_url.startsWith('https://') ||
      (kind === 'image' && !(body.width > 0 && body.height > 0))) {
    throw Object.assign(new Error('The uploaded media could not be verified. Please try again.'), { status: 502 });
  }
  return { url: body.secure_url, width: body.width, height: body.height };
}

export async function uploadImage(dataUrl) {
  if (!mediaConfigured) throw Object.assign(new Error('Image upload is not configured on the server.'), { status: 503 });
  const match = IMAGE_DATA_URL.exec(String(dataUrl ?? ''));
  if (!match) throw Object.assign(new Error('Please choose a PNG, JPG, WEBP or GIF image.'), { status: 400 });
  if (bytesOf(match[2]) > MAX_IMAGE_BYTES) {
    throw Object.assign(new Error('Please choose an image under 8 MB.'), { status: 413 });
  }
  return uploadToCloudinary(dataUrl, 'image');
}

export async function uploadVideo(dataUrl) {
  if (!mediaConfigured) throw Object.assign(new Error('Video upload is not configured on the server.'), { status: 503 });
  const match = VIDEO_DATA_URL.exec(String(dataUrl ?? ''));
  if (!match) throw Object.assign(new Error('Please choose an MP4, WEBM or MOV video.'), { status: 400 });
  if (bytesOf(match[2]) > MAX_VIDEO_BYTES) {
    throw Object.assign(new Error('Please choose a video under 40 MB.'), { status: 413 });
  }
  return uploadToCloudinary(dataUrl, 'video');
}

/** One endpoint for the product media box: images and videos go through here. */
export async function uploadMedia(dataUrl) {
  const value = String(dataUrl ?? '');
  if (VIDEO_DATA_URL.test(value)) return uploadVideo(value);
  if (IMAGE_DATA_URL.test(value)) return uploadImage(value);
  throw Object.assign(
    new Error('Please choose an image (PNG, JPG, WEBP, GIF) or a video (MP4, WEBM, MOV).'),
    { status: 400 }
  );
}
