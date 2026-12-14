export const validBounds = (lo, hi) => {
  if (!Number.isFinite(lo) || !Number.isFinite(hi)) {
    return false;
  }

  return lo <= hi;
};
