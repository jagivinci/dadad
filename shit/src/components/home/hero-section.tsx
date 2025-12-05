"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Play, Users, Eye, Clock, Calendar } from "lucide-react";

const featuredStreams = [
  {
    id: 1,
    title: "World Championship Finals",
    game: "League of Legends",
    team1: { name: "SKT T1", logo: "🏆" },
    team2: { name: "G2 Esports", logo: "⚡" },
    viewers: "125.7K",
    status: "LIVE",
    thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=450&fit=crop",
    timeLeft: "Best of 5",
  },
  {
    id: 2,
    title: "Major Tournament Semi-Finals",
    game: "CS:GO",
    team1: { name: "FaZe Clan", logo: "🔥" },
    team2: { name: "Astralis", logo: "⭐" },
    viewers: "89.2K",
    status: "LIVE",
    thumbnail: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=450&fit=crop",
    timeLeft: "Map 3/3",
  },
  {
    id: 3,
    title: "Valorant Champions Tour",
    game: "Valorant",
    team1: { name: "Sentinels", logo: "🛡️" },
    team2: { name: "100 Thieves", logo: "💎" },
    viewers: "67.4K",
    status: "UPCOMING",
    thumbnail: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=800&h=450&fit=crop",
    timeLeft: "Starts in 2h",
  },
];

export function HeroSection() {
  const [currentStream, setCurrentStream] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStream((prev) => (prev + 1) % featuredStreams.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const featured = featuredStreams[currentStream];

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000 ease-in-out"
        style={{
          backgroundImage: `url(${featured.thumbnail})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/60" />
        <div className="absolute inset-0 bg-hero-gradient" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 grid lg:grid-cols-2 gap-8 items-center">
        {/* Left Content */}
        <div className="space-y-6">
          <div className="flex items-center space-x-2">
            <Badge
              variant={featured.status === "LIVE" ? "default" : "secondary"}
              className={`${
                featured.status === "LIVE"
                  ? "bg-red-500 hover:bg-red-600 live-pulse"
                  : "bg-primary/20 text-primary"
              } text-sm font-bold`}
            >
              {featured.status === "LIVE" && (
                <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse" />
              )}
              {featured.status}
            </Badge>
            <Badge variant="outline" className="text-xs">
              {featured.game}
            </Badge>
          </div>

          <div>
            <h1 className="text-4xl lg:text-6xl font-gaming font-bold mb-4 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              {featured.title}
            </h1>
            <div className="flex items-center space-x-6 text-lg">
              <div className="flex items-center space-x-2">
                <span className="text-2xl">{featured.team1.logo}</span>
                <span className="font-semibold">{featured.team1.name}</span>
              </div>
              <span className="text-primary font-bold">VS</span>
              <div className="flex items-center space-x-2">
                <span className="text-2xl">{featured.team2.logo}</span>
                <span className="font-semibold">{featured.team2.name}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-6 text-muted-foreground">
            <div className="flex items-center space-x-2">
              <Eye className="h-4 w-4" />
              <span>{featured.viewers} viewers</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4" />
              <span>{featured.timeLeft}</span>
            </div>
          </div>

          <div className="flex space-x-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90 neon-glow">
              <Play className="h-5 w-5 mr-2" />
              Watch Now
            </Button>
            <Button variant="outline" size="lg">
              <Users className="h-5 w-5 mr-2" />
              Follow Teams
            </Button>
          </div>
        </div>

        {/* Right Content - Stream Thumbnails */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold mb-4">Featured Streams</h3>
          <div className="space-y-3">
            {featuredStreams.map((stream, index) => (
              <Card
                key={stream.id}
                className={`cursor-pointer transition-all duration-300 card-hover ${
                  index === currentStream ? "ring-2 ring-primary neon-glow" : ""
                }`}
                onClick={() => setCurrentStream(index)}
              >
                <CardContent className="p-3">
                  <div className="flex space-x-3">
                    <div className="relative w-24 h-14 rounded-md overflow-hidden">
                      <img
                        src={stream.thumbnail}
                        alt={stream.title}
                        className="w-full h-full object-cover"
                      />
                      {stream.status === "LIVE" && (
                        <div className="absolute top-1 left-1">
                          <Badge className="bg-red-500 text-xs px-1 py-0">
                            LIVE
                          </Badge>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm truncate">
                        {stream.title}
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        {stream.team1.name} vs {stream.team2.name}
                      </p>
                      <div className="flex items-center space-x-3 text-xs text-muted-foreground mt-1">
                        <span className="flex items-center space-x-1">
                          <Eye className="h-3 w-3" />
                          <span>{stream.viewers}</span>
                        </span>
                        <span>{stream.timeLeft}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Stream Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {featuredStreams.map((stream, index) => (
          <button
            key={`stream-${stream.id}-${index}`}
            onClick={() => setCurrentStream(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentStream
                ? "bg-primary neon-glow"
                : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
