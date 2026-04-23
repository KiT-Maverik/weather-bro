const locale = {
  recentCities: 'Recent cities',
  shownCount: (count: number) => `${count} shown`,
  deleteLabel: 'Delete',
  deleteAriaLabel: (city: string) =>
    `Delete ${city} from remembered cities`,
  searchHistoryEmpty: 'No remembered cities match the current text.',
} as const

export default locale
