"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Clock, MapPin, Trophy, Users, DollarSign, Bell } from "lucide-react";

const upcomingTournaments = [
  {
    id: 1,
    name: "World Championship 2024",
    game: "League of Legends",
    startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    location: "Seoul, South Korea",
    prizePool: "$2,225,000",
    teams: 24,
    format: "Double Elimination",
    organizer: "Riot Games",
    thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=200&fit=crop",
    status: "Registration Open",
    featured: true,
  },
  {
    id: 2,
    name: "IEM Katowice 2024",
    game: "CS:GO",
    startDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
    location: "Katowice, Poland",
    prizePool: "$1,000,000",
    teams: 16,
    format: "Single Elimination",
    organizer: "ESL Gaming",
    thumbnail: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=200&fit=crop",
    status: "Coming Soon",
    featured: false,
  },
  {
    id: 3,
    name: "VCT Champions",
    game: "Valorant",
    startDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000), // 21 days from now
    location: "Los Angeles, USA",
    prizePool: "$1,500,000",
    teams: 16,
    format: "Double Elimination",
    organizer: "Riot Games",
    thumbnail: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=400&h=200&fit=crop",
    status: "Qualifiers",
    featured: true,
  },
  {
    id: 4,
    name: "The International 2024",
    game: "Dota 2",
    startDate: new Date(Date.now() + 35 * 24 * 60 * 60 * 1000), // 35 days from now
    location: "Singapore",
    prizePool: "$15,000,000",
    teams: 20,
    format: "Swiss + Playoffs",
    organizer: "Valve Corporation",
    thumbnail: "https://images.unsplash.com/photo-1551103782-8ab07afd45c1?w=400&h=200&fit=crop",
    status: "TBD",
    featured: true,
  },
];

function CountdownTimer({ targetDate }: { targetDate: Date }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex space-x-2 text-center">
      <div className="bg-primary/10 rounded-lg p-2 min-w-[50px]">
        <div className="text-lg font-bold text-primary">{timeLeft.days}</div>
        <div className="text-xs text-muted-foreground">Days</div>
      </div>
      <div className="bg-primary/10 rounded-lg p-2 min-w-[50px]">
        <div className="text-lg font-bold text-primary">{timeLeft.hours}</div>
        <div className="text-xs text-muted-foreground">Hours</div>
      </div>
      <div className="bg-primary/10 rounded-lg p-2 min-w-[50px]">
        <div className="text-lg font-bold text-primary">{timeLeft.minutes}</div>
        <div className="text-xs text-muted-foreground">Min</div>
      </div>
      <div className="bg-primary/10 rounded-lg p-2 min-w-[50px]">
        <div className="text-lg font-bold text-primary">{timeLeft.seconds}</div>
        <div className="text-xs text-muted-foreground">Sec</div>
      </div>
    </div>
  );
}

export function UpcomingTournaments() {
  return (
    <section className="py-16 bg-gaming-gradient">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-gaming font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Upcoming Tournaments
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Don't miss the biggest esports events coming soon. Set reminders and follow your favorite tournaments
          </p>
        </div>

        {/* Featured Tournament */}
        <div className="mb-12">
          {upcomingTournaments
            .filter(tournament => tournament.featured)
            .slice(0, 1)
            .map((tournament) => (
              <Card key={tournament.id} className="bg-card border-border overflow-hidden">
                <CardContent className="p-0">
                  <div className="grid lg:grid-cols-2 gap-0">
                    {/* Image */}
                    <div className="relative aspect-video lg:aspect-square">
                      <img
                        src={tournament.thumbnail}
                        alt={tournament.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-accent">Featured</Badge>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-2xl font-gaming font-bold text-white mb-2">
                          {tournament.name}
                        </h3>
                        <Badge variant="outline" className="text-white border-white/50">
                          {tournament.game}
                        </Badge>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-8 flex flex-col justify-between">
                      <div>
                        <div className="mb-6">
                          <h4 className="text-lg font-semibold mb-4">Tournament Details</h4>
                          <div className="space-y-3">
                            <div className="flex items-center space-x-3 text-muted-foreground">
                              <MapPin className="h-4 w-4" />
                              <span>{tournament.location}</span>
                            </div>
                            <div className="flex items-center space-x-3 text-muted-foreground">
                              <DollarSign className="h-4 w-4" />
                              <span>Prize Pool: {tournament.prizePool}</span>
                            </div>
                            <div className="flex items-center space-x-3 text-muted-foreground">
                              <Users className="h-4 w-4" />
                              <span>{tournament.teams} Teams</span>
                            </div>
                            <div className="flex items-center space-x-3 text-muted-foreground">
                              <Trophy className="h-4 w-4" />
                              <span>{tournament.format}</span>
                            </div>
                          </div>
                        </div>

                        <div className="mb-6">
                          <h4 className="text-lg font-semibold mb-4">Starts In</h4>
                          <CountdownTimer targetDate={tournament.startDate} />
                        </div>
                      </div>

                      <div className="flex space-x-3">
                        <Button className="flex-1">
                          <Bell className="h-4 w-4 mr-2" />
                          Set Reminder
                        </Button>
                        <Button variant="outline" className="flex-1">
                          <Calendar className="h-4 w-4 mr-2" />
                          View Schedule
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
        </div>

        {/* Other Tournaments */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcomingTournaments.slice(1).map((tournament) => (
            <Card key={tournament.id} className="group card-hover bg-card border-border overflow-hidden">
              <CardContent className="p-0">
                {/* Thumbnail */}
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={tournament.thumbnail}
                    alt={tournament.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <Badge variant="secondary" className="bg-black/70 text-white">
                      {tournament.status}
                    </Badge>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <h3 className="font-bold text-white mb-1 line-clamp-2">
                      {tournament.name}
                    </h3>
                    <Badge variant="outline" className="text-white border-white/50 text-xs">
                      {tournament.game}
                    </Badge>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <div className="space-y-2 text-sm mb-4">
                    <div className="flex items-center space-x-2 text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      <span>{tournament.location}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-muted-foreground">
                      <DollarSign className="h-3 w-3" />
                      <span>{tournament.prizePool}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-muted-foreground">
                      <Users className="h-3 w-3" />
                      <span>{tournament.teams} Teams</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="text-xs text-muted-foreground mb-2">Starts in:</div>
                    <div className="flex space-x-1">
                      <div className="bg-primary/10 rounded px-2 py-1 text-xs">
                        <span className="font-bold text-primary">
                          {Math.floor((tournament.startDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24))}
                        </span>
                        <span className="text-muted-foreground ml-1">days</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline" className="flex-1 text-xs">
                      <Bell className="h-3 w-3 mr-1" />
                      Remind
                    </Button>
                    <Button size="sm" variant="ghost" className="flex-1 text-xs">
                      Details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-8">
          <Button size="lg" variant="outline">
            <Calendar className="h-5 w-5 mr-2" />
            View Full Tournament Calendar
          </Button>
        </div>
      </div>
    </section>
  );
}
