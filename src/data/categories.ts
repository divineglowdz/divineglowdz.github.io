export const productCategories = [
  'Primer / Base', 'Fond de Teint', 'Anti cernes / Correcteur', 'Poudre', 'Blush',
  'Bronzer & Contour', 'Highlighter / Illuminateur', 'Fixateur', 'Mascara', 'Sourcils',
  'Lèvres', 'Palette', 'Pack', 'Accessoires', 'Soins', 'Parfums',
] as const

// Only repairs old spellings. A category offered in the admin must always come
// back unchanged, otherwise its products disappear from the shop.
export function normalizeCategory(value: unknown) {
  const category = String(value || '').trim()
  if (category === 'Primer') return 'Primer / Base'

  // Older imported records lost the accented character in "Lèvres".
  if (category.replace(/\s+/g, '').toLowerCase() === 'lvres') return 'Lèvres'

  return category
}

export const isKnownCategory = (category: string) => (productCategories as readonly string[]).includes(category)
