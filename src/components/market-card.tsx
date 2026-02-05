import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { WeatherMarket } from "@/lib/types";

const categoryColors: Record<WeatherMarket["category"], string> = {
  temperature: "text-orange-400",
  precipitation: "text-blue-400",
  condition: "text-purple-400",
  wind: "text-teal-400",
};

const formatVolume = (v: number) => v >= 1000 ? `$${(v / 1000).toFixed(1)}k` : `$${v}`;

export function MarketCard({ market }: { market: WeatherMarket }) {
  const yesPercent = Math.round(market.yesPrice * 100);
  const noPercent = Math.round(market.noPrice * 100);

  return (
    <Card>
      <CardContent className="p-4">
        <div className="mb-3 flex items-start justify-between gap-2">
          <p className="text-sm text-pretty font-medium leading-snug">{market.question}</p>
          <Badge variant="outline" className="shrink-0 text-xs">
            {market.expiresAt}
          </Badge>
        </div>

        <div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
          <span className={categoryColors[market.category]}>{market.category}</span>
          <span>·</span>
          <span className="tabular-nums">{formatVolume(market.volume)} vol</span>
        </div>

        <div className="mb-3 h-2 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-emerald-500"
            style={{ width: `${yesPercent}%` }}
          />
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10 hover:text-emerald-300"
          >
            <span className="tabular-nums">Yes {yesPercent}¢</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="flex-1 border-red-500/30 text-red-400 hover:bg-red-500/10 hover:text-red-300"
          >
            <span className="tabular-nums">No {noPercent}¢</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
