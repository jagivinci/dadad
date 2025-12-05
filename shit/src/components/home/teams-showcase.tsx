"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Trophy, TrendingUp, Users, Star, MapPin } from "lucide-react";

const topTeams = [
  {
    id: 1,
    name: "SKT T1",
    logo: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop&crop=center",
    game: "League of Legends",
    rank: 1,
    region: "Korea",
    winRate: "87%",
    totalWins: "124",
    recentForm: [true, true, true, false, true], // W/L last 5 matches
    prize: "$2.4M",
    followers: "1.2M",
    trending: true,
  },
  {
    id: 2,
    name: "FaZe Clan",
    logo: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=100&h=100&fit=crop&crop=center",
    game: "CS:GO",
    rank: 2,
    region: "Europe",
    winRate: "82%",
    totalWins: "98",
    recentForm: [true, true, false, true, true],
    prize: "$1.8M",
    followers: "890K",
    trending: false,
  },
  {
    id: 3,
    name: "Sentinels",
    logo: "https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=100&h=100&fit=crop&crop=center",
    game: "Valorant",
    rank: 3,
    region: "North America",
    winRate: "79%",
    totalWins: "87",
    recentForm: [true, false, true, true, true],
    prize: "$1.5M",
    followers: "756K",
    trending: true,
  },
  {
    id: 4,
    name: "G2 Esports",
    logo: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=100&h=100&fit=crop&crop=center",
    game: "League of Legends",
    rank: 4,
    region: "Europe",
    winRate: "76%",
    totalWins: "102",
    recentForm: [false, true, true, true, false],
    prize: "$1.9M",
    followers: "934K",
    trending: false,
  },
  {
    id: 5,
    name: "Team Liquid",
    logo: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=100&h=100&fit=crop&crop=center",
    game: "Dota 2",
    rank: 5,
    region: "North America",
    winRate: "74%",
    totalWins: "79",
    recentForm: [true, true, false, false, true],
    prize: "$2.1M",
    followers: "823K",
    trending: true,
  },
  {
    id: 6,
    name: "Cloud9",
    logo: "https://images.unsplash.com/photo-1551103782-8ab07afd45c1?w=100&h=100&fit=crop&crop=center",
    game: "CS:GO",
    rank: 6,
    region: "North America",
    winRate: "71%",
    totalWins: "65",
    recentForm: [true, false, true, false, true],
    prize: "$1.3M",
    followers: "612K",
    trending: false,
  },
];

const getRankColor = (rank: number) => {
  switch (rank) {
    case 1: return "bg-gradient-to-r from-yellow-400 to-yellow-600 text-black";
    case 2: return "bg-gradient-to-r from-gray-300 to-gray-500 text-black";
    case 3: return "bg-gradient-to-r from-amber-600 to-amber-800 text-white";
    default: return "bg-muted text-muted-foreground";
  }
};

export function TeamsShowcase() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-gaming font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Top Esports Teams
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Follow the world's most dominant esports organizations and track their performance across multiple games
          </p>
        </div>

        {/* Teams Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {topTeams.map((team) => (
            <Card key={team.id} className="group card-hover bg-card border-border overflow-hidden">
              <CardContent className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <img
                        src={team.logo}
                        alt={team.name}
                        className="w-12 h-12 rounded-lg object-cover ring-2 ring-primary/20"
                      />
                      <div className={`absolute -top-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${getRankColor(team.rank)}`}>
                        #{team.rank}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg group-hover:text-primary transition-colors">
                        {team.name}
                      </h3>
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        <span>{team.region}</span>
                      </div>
                    </div>
                  </div>
                  {team.trending && (
                    <Badge className="bg-accent/20 text-accent">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      Trending
                    </Badge>
                  )}
                </div>

                {/* Game Badge */}
                <Badge variant="outline" className="mb-4">
                  {team.game}
                </Badge>

                {/* Stats */}
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Win Rate</span>
                    <span className="font-semibold text-green-400">{team.winRate}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Total Wins</span>
                    <span className="font-semibold">{team.totalWins}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Prize Money</span>
                    <span className="font-semibold text-primary">{team.prize}</span>
                  </div>
                </div>

                {/* Recent Form */}
                <div className="mb-4">
                  <span className="text-sm text-muted-foreground mb-2 block">Recent Form</span>
                  <div className="flex space-x-1">
                    {team.recentForm.map((win, index) => (
                      <div
                        key={`${team.id}-form-${index}`}
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                          win
                            ? "bg-green-500 text-white"
                            : "bg-red-500 text-white"
                        }`}
                      >
                        {win ? "W" : "L"}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>{team.followers} followers</span>
                  </div>
                  <Button variant="ghost" size="sm" className="text-primary hover:text-primary">
                    <Star className="h-4 w-4 mr-1" />
                    Follow
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <Button size="lg" variant="outline" className="group">
            <Trophy className="h-5 w-5 mr-2 group-hover:text-primary transition-colors" />
            View All Teams
          </Button>
        </div>
      </div>
    </section>
  );
}
