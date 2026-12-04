// Pure helpers for the review summary shown on the product page. The reviews
// themselves live on the owner's Google Sheet (see src/api.js: fetchReviews /
// submitReview) so every visitor sees the same list, not just their own browser.

/** Average score and how many reviews gave each star (5 -> 1). */
export function reviewSummary(list) {
  const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let total = 0;
  for (const review of list) {
    const star = Math.min(5, Math.max(1, Math.round(Number(review.rating) || 0)));
    counts[star] += 1;
    total += star;
  }
  return {
    counts,
    count: list.length,
    average: list.length ? total / list.length : 0
  };
}

/** "★★★☆☆" for a 0-5 score. */
export const starString = (score) => {
  const full = Math.min(5, Math.max(0, Math.round(Number(score) || 0)));
  return '★'.repeat(full) + '☆'.repeat(5 - full);
};
