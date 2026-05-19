/** Fallback when Dog CEO CDN fails — placedog.net by breed id hash */
export function fallbackImageUrl(seed = 'dog') {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) % 1000;
  const id = (h % 50) + 1;
  return `https://placedog.net/780/1040?id=${id}`;
}

export function handleImageError(e, item) {
  const img = e.currentTarget;
  if (img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = '1';
  img.src = fallbackImageUrl(item?.id || item?.label || 'dog');
}
