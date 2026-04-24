export type PageMetaValue = string | ((...args: any[]) => string)

export interface PageMeta {
  title: PageMetaValue
  href: PageMetaValue
}

export const page = {
  forecast: {
    title: 'Forecast',
    href: (city?: string) => {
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
    href: '/history',
  },
} satisfies { [key: string]: PageMeta }
