const locale = {
  title: 'Loading forecast',
  description: (city: string) => `Checking the latest weather data for ${city}.`,
} as const

export default locale
