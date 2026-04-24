export type PageMetaValue = string | ((...args: any[]) => string)

export interface PageMeta {
  title: PageMetaValue
  href: PageMetaValue
}

export const page = {
  forecast: {
    title: 'Forecast',
    href: (city?: string) => `/${city ? `?city=${city}` : ''}`,
  },
  history: {
    title: 'History',
    href: '/history',
  },
} satisfies { [key: string]: PageMeta }
