"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { WeatherCard } from "@/components/weather-card";
import { MarketCard } from "@/components/market-card";
import { cities, markets } from "@/lib/data";

export default function Home() {
  const [activeCity, setActiveCity] = useState(cities[0].city);

  return (
    <div className="min-h-dvh bg-background">
      <header className="border-b">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <span className="text-xl font-bold text-balance">WeatherGamble</span>
          <p className="text-sm text-pretty text-muted-foreground">
            Real forecasts. Real odds.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6">
        <Tabs value={activeCity} onValueChange={setActiveCity}>
          <TabsList>
            {cities.map((c) => (
              <TabsTrigger key={c.city} value={c.city}>
                {c.city}
              </TabsTrigger>
            ))}
          </TabsList>

          {cities.map((c) => {
            const cityMarkets = markets.filter((m) => m.city === c.city);
            return (
              <TabsContent key={c.city} value={c.city}>
                <div className="mt-4 space-y-6">
                  <WeatherCard weather={c} />
                  <Separator />
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <h2 className="text-lg font-semibold text-balance">Markets</h2>
                      <p className="text-sm tabular-nums text-muted-foreground">
                        {cityMarkets.length} active
                      </p>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {cityMarkets.map((m) => (
                        <MarketCard key={m.id} market={m} />
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>
            );
          })}
        </Tabs>
      </main>
    </div>
  );
}
