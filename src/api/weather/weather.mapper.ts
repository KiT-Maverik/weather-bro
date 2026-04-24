import type {
  ForecastResponse,
  GeocodingResult,
  WeatherReport,
} from '../../types/weather'
import { buildCityLabel, getWeatherDescription } from '../../utils/weather'

export function mapWeatherReport(
  location: GeocodingResult,
  forecastData: ForecastResponse,
): WeatherReport {
  if (
    !forecastData.current ||
    !forecastData.current_units ||
    !forecastData.daily ||
    !forecastData.daily_units
  ) {
    throw new Error('The weather response is incomplete.')
  }

  return {
    cityLabel: buildCityLabel(location),
    currentTemperature: forecastData.current.temperature_2m,
    temperatureUnit: forecastData.current_units.temperature_2m,
    description: getWeatherDescription(forecastData.current.weather_code),
    minTemperature: forecastData.daily.temperature_2m_min[0],
    maxTemperature: forecastData.daily.temperature_2m_max[0],
    windSpeed: forecastData.current.wind_speed_10m,
    windSpeedUnit: forecastData.current_units.wind_speed_10m,
  }
}
