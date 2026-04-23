const locale = {
  title: 'Weather bro',
  searchPlaceholder: 'Enter a city name',
  searchSubmit: 'Get forecast',
  recentCities: 'Recent cities',
  shownCount: (count: number) => `${count} shown`,
  deleteLabel: 'Delete',
  deleteAriaLabel: (city: string) =>
    `Delete ${city} from remembered cities`,
  searchHistoryEmpty: 'No remembered cities match the current text.',
} as const

export default locale
