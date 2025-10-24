export interface WeatherDetails {
  humidity: number;
  windSpeed: number;
  pressure: number;
}

export interface DailyForecast {
  dt: number;
  date: string;
  tempDay: number;
  tempNight: number;
  description: string;
  icon: string;
  details: WeatherDetails;
}

export interface WeatherState {
  city: string;
  latitude: number | null;
  longitude: number | null;
  forecasts: DailyForecast[];
  isLoading: boolean;
  error: string | null;
}
