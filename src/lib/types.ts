export type WeatherCondition = "sunny" | "cloudy" | "rainy" | "stormy" | "snowy" | "windy";

export interface HourlyForecast {
  hour: string;
  temp: number;
  condition: WeatherCondition;
  precipChance: number;
}

export interface CityWeather {
  city: string;
  state: string;
  currentTemp: number;
  feelsLike: number;
  high: number;
  low: number;
  condition: WeatherCondition;
  humidity: number;
  windSpeed: number;
  precipChance: number;
  precipAmount: number;
  hourly: HourlyForecast[];
}

export interface WeatherMarket {
  id: string;
  question: string;
  city: string;
  category: "temperature" | "precipitation" | "condition" | "wind";
  yesPrice: number;
  noPrice: number;
  volume: number;
  expiresAt: string;
}
