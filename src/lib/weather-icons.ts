import { WeatherCondition } from "./types";

const weatherEmojis: Record<WeatherCondition, string> = {
  sunny: "\u2600\uFE0F",
  cloudy: "\u2601\uFE0F",
  rainy: "\uD83C\uDF27\uFE0F",
  stormy: "\u26C8\uFE0F",
  snowy: "\uD83C\uDF28\uFE0F",
  windy: "\uD83C\uDF2C\uFE0F",
};

const conditionLabels: Record<WeatherCondition, string> = {
  sunny: "Sunny",
  cloudy: "Cloudy",
  rainy: "Rainy",
  stormy: "Thunderstorms",
  snowy: "Snow",
  windy: "Windy",
};

export const getWeatherEmoji = (condition: WeatherCondition) => weatherEmojis[condition];
export const getConditionLabel = (condition: WeatherCondition) => conditionLabels[condition];
