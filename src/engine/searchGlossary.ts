import type { GlossaryCategory, GlossaryFaqItem } from '../data/types'

export function normalizeSearchText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

export function filterGlossaryItems(
  items: readonly GlossaryFaqItem[],
  query: string,
  category: GlossaryCategory | 'all',
): GlossaryFaqItem[] {
  const normalizedQuery = normalizeSearchText(query)

  return items.filter((item) => {
    if (category !== 'all' && item.category !== category) {
      return false
    }
    if (!normalizedQuery) {
      return true
    }

    const haystack = normalizeSearchText(
      [
        item.titlePt,
        item.titleEn ?? '',
        ...(item.aliasesPt ?? []),
        ...(item.aliasesEn ?? []),
        item.summary,
      ].join(' '),
    )

    return normalizedQuery.split(/\s+/).every((token) => haystack.includes(token))
  })
}
