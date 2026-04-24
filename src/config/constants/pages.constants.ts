export interface StaticPageMeta {
  title: string
  path: string
}

export interface ForecastPageMeta extends StaticPageMeta {
  buildHref: (city?: string) => string
}

export interface HistoryPageMeta extends StaticPageMeta {
  buildHref: () => string
}

export interface PagesMeta {
  forecast: ForecastPageMeta
  history: HistoryPageMeta
}

export const page = {
  forecast: {
    title: 'Forecast',
    path: '/',
    buildHref: (city?: string) => {
      const trimmedCity = city?.trim()

      if (!trimmedCity) {
        return '/'
      }

      const searchParams = new URLSearchParams()
      searchParams.set('city', trimmedCity)

      return `/?${searchParams.toString()}`
    },
  },
  history: {
    title: 'History',
    path: '/history',
    buildHref: () => '/history',
  },
} satisfies PagesMeta
