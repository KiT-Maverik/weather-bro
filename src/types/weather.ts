export type GeocodingResult = {
  name: string
  country: string
  admin1?: string
  latitude: number
  longitude: number
  timezone?: string
}

export type GeocodingResponse = {
  results?: GeocodingResult[]
}

export type ForecastResponse = {
  current?: {
    temperature_2m: number
    weather_code: number
    wind_speed_10m: number
  }
  current_units?: {
    temperature_2m: string
    wind_speed_10m: string
  }
  daily?: {
    temperature_2m_min: number[]
    temperature_2m_max: number[]
  }
  daily_units?: {
    temperature_2m_min: string
    temperature_2m_max: string
  }
}

export type WeatherReport = {
  cityLabel: string
  currentTemperature: number
  temperatureUnit: string
  description: string
  minTemperature: number
  maxTemperature: number
  windSpeed: number
  windSpeedUnit: string
}

export type WeatherStatus = 'idle' | 'loading' | 'success' | 'error'
