"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Play, Eye, Users, Clock, Gamepad2 } from "lucide-react";

const liveStreams = [
  {
    id: 1,
    title: "EU Masters Spring Split Finals",
    game: "League of Legends",
    streamer: "RiotGames",
    viewers: "45.2K",
    thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=225&fit=crop",
    category: "Tournament",
    language: "EN",
    duration: "3h 24m",
  },
  {
    id: 2,
    title: "IEM Katowice Highlights",
    game: "CS:GO",
    streamer: "ESL_CSGO",
    viewers: "32.1K",
    thumbnail: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=225&fit=crop",
    category: "Professional",
    language: "EN",
    duration: "2h 15m",
  },
  {
    id: 3,
    title: "Valorant Champions Tour",
    game: "Valorant",
    streamer: "ValorantEsports",
    viewers: "28.7K",
    thumbnail: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=400&h=225&fit=crop",
    category: "Championship",
    language: "EN",
    duration: "1h 45m",
  },
  {
    id: 4,
    title: "Overwatch League Grand Finals",
    game: "Overwatch 2",
    streamer: "OverwatchLeague",
    viewers: "19.4K",
    thumbnail: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&h=225&fit=crop",
    category: "League",
    language: "EN",
    duration: "4h 12m",
  },
  {
    id: 5,
    title: "Dota 2 The International",
    game: "Dota 2",
    streamer: "Dota2TI",
    viewers: "67.8K",
    thumbnail: "https://images.unsplash.com/photo-1551103782-8ab07afd45c1?w=400&h=225&fit=crop",
    category: "Major",
    language: "EN",
    duration: "5h 33m",
  },
  {
    id: 6,
    title: "Rocket League Championship",
    game: "Rocket League",
    streamer: "RocketLeague",
    viewers: "15.3K",
    thumbnail: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=400&h=225&fit=crop",
    category: "Championship",
    language: "EN",
    duration: "2h 28m",
  },
];

export function LiveStreams() {
  return (
    <section className="py-16 bg-gaming-gradient">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-gaming font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Live Tournaments
            </h2>
            <p className="text-muted-foreground">
              Watch the best esports action happening right now
            </p>
          </div>
          <Button variant="outline" className="hidden md:flex">
            <Gamepad2 className="h-4 w-4 mr-2" />
            View All
          </Button>
        </div>

        {/* Live Stream Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {liveStreams.map((stream) => (
            <Card key={stream.id} className="group card-hover bg-card border-border overflow-hidden">
              <CardContent className="p-0">
                {/* Thumbnail */}
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={stream.thumbnail}
                    alt={stream.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />

                  {/* Live Badge */}
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-red-500 hover:bg-red-600 live-pulse">
                      <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse" />
                      LIVE
                    </Badge>
                  </div>

                  {/* Viewer Count */}
                  <div className="absolute top-3 right-3">
                    <Badge variant="secondary" className="bg-black/70 text-white">
                      <Eye className="h-3 w-3 mr-1" />
                      {stream.viewers}
                    </Badge>
                  </div>

                  {/* Duration */}
                  <div className="absolute bottom-3 right-3">
                    <Badge variant="secondary" className="bg-black/70 text-white">
                      {stream.duration}
                    </Badge>
                  </div>

                  {/* Play Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                    <Button
                      size="lg"
                      className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-90 group-hover:scale-100 neon-glow"
                    >
                      <Play className="h-6 w-6 mr-2" />
                      Watch
                    </Button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Badge variant="outline" className="text-xs">
                      {stream.game}
                    </Badge>
                    <Badge variant="secondary" className="text-xs bg-primary/20 text-primary">
                      {stream.category}
                    </Badge>
                  </div>

                  <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                    {stream.title}
                  </h3>

                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{stream.streamer}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span className="w-2 h-2 bg-green-500 rounded-full" />
                      <span>{stream.language}</span>
                    </div>
                  </div>

                  {/* Stream Stats */}
                  <div className="mt-3 pt-3 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                    <span className="flex items-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span>Started {stream.duration} ago</span>
                    </span>
                    <Button variant="ghost" size="sm" className="h-6 text-xs">
                      Follow
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button Mobile */}
        <div className="flex justify-center mt-8 md:hidden">
          <Button variant="outline" className="w-full max-w-xs">
            <Gamepad2 className="h-4 w-4 mr-2" />
            View All Live Streams
          </Button>
        </div>
      </div>
    </section>
  );
}
