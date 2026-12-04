// Approved brand spellings. These are names, never dictionary translations.
export const PRODUCT_NAME_SPELLINGS = {
  'bride to be': { ta: 'பிரைட் டு பீ', te: 'బ్రైడ్ టు బీ', hi: 'ब्राइड टू बी' },
  'miss bride': { ta: 'மிஸ் பிரைட்', te: 'మిస్ బ్రైడ్', hi: 'मिस ब्राइड' },
  'ortho-g': { ta: 'ஆர்த்தோ-ஜி', te: 'ఆర్థో-జి', hi: 'ऑर्थो-जी' },
  keshdharshni: { ta: 'கேஷ்தர்ஷ்னி', te: 'కేశ్‌దర్శ్ని', hi: 'केशदर्शनी' },
  byewart: { ta: 'பைவார்ட்', te: 'బైవార్ట్', hi: 'बायवार्ट' }
};

export function approvedProductName(name, lang) {
  return PRODUCT_NAME_SPELLINGS[String(name ?? '').trim().toLowerCase().replace(/\s+/g, ' ')]?.[lang];
}
