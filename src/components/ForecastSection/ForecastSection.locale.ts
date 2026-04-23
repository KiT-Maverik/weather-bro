const locale = {
  sectionLabel: 'Forecast',
  sectionSummaryEmpty: 'No city submitted yet',
  loadingTitle: 'Loading forecast',
  loadingDescription: (city: string) =>
    `Checking the latest weather data for ${city}.`,
  errorTitle: 'Forecast unavailable',
  idleTitle: 'Search for a city',
  idleDescription:
    'Enter a city name above to see the current temperature, weather description, daily minimum and maximum, and wind speed.',
  currentLabel: 'Current',
  lowLabel: "Today's low",
  lowDescription: 'Minimum temperature for the day.',
  highLabel: "Today's high",
  highDescription: 'Maximum temperature for the day.',
  windLabel: 'Wind',
  windDescription: 'Current wind speed.',
}

export default locale
