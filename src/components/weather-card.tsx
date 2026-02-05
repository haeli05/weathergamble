import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CityWeather } from "@/lib/types";
import { getWeatherEmoji, getConditionLabel } from "@/lib/weather-icons";

export function WeatherCard({ weather }: { weather: CityWeather }) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">
            {weather.city}, {weather.state}
          </CardTitle>
          <Badge variant="secondary">{getConditionLabel(weather.condition)}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4">
          <span className="text-5xl">{getWeatherEmoji(weather.condition)}</span>
          <div>
            <p className="text-4xl font-bold tabular-nums">{weather.currentTemp}°F</p>
            <p className="text-sm text-pretty tabular-nums text-muted-foreground">
              Feels like {weather.feelsLike}°F
            </p>
          </div>
          <div className="ml-auto text-right text-sm text-muted-foreground">
            <p className="tabular-nums">H: {weather.high}° L: {weather.low}°</p>
            <p className="tabular-nums">Humidity: {weather.humidity}%</p>
            <p className="tabular-nums">Wind: {weather.windSpeed} mph</p>
          </div>
        </div>

        {weather.precipChance > 0 && (
          <div className="rounded-lg bg-muted/50 px-3 py-2">
            <p className="text-sm text-pretty">
              <span className="font-medium tabular-nums">{weather.precipChance}%</span> chance of precip
              {weather.precipAmount > 0 && (
                <span className="text-muted-foreground"> · {weather.precipAmount}" expected</span>
              )}
            </p>
          </div>
        )}

        <div className="flex gap-2 overflow-x-auto pb-1">
          {weather.hourly.map((h) => (
            <div
              key={h.hour}
              className="flex min-w-[60px] flex-col items-center gap-1 rounded-lg border px-2 py-2 text-xs"
            >
              <span className="text-muted-foreground">{h.hour}</span>
              <span className="text-base">{getWeatherEmoji(h.condition)}</span>
              <span className="font-medium tabular-nums">{h.temp}°</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
