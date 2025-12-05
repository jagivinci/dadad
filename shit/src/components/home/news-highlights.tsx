"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Play, Clock, Eye, TrendingUp, MessageCircle, Share, Newspaper } from "lucide-react";

const newsArticles = [
  {
    id: 1,
    title: "SKT T1 Dominates World Championship Qualifiers",
    excerpt: "The Korean powerhouse showcases exceptional teamwork and strategy in their latest victory against G2 Esports.",
    author: "Sarah Chen",
    publishedAt: "2 hours ago",
    readTime: "3 min read",
    thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=250&fit=crop",
    category: "League of Legends",
    trending: true,
    views: "12.5K",
    comments: 243,
  },
  {
    id: 2,
    title: "New Meta Changes Shake Up CS:GO Competitive Scene",
    excerpt: "Professional teams adapt to recent weapon balancing updates that have significantly impacted tournament strategies.",
    author: "Marcus Rodriguez",
    publishedAt: "4 hours ago",
    readTime: "5 min read",
    thumbnail: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=250&fit=crop",
    category: "CS:GO",
    trending: false,
    views: "8.7K",
    comments: 156,
  },
  {
    id: 3,
    title: "Valorant Champions Tour 2024 Format Revealed",
    excerpt: "Riot Games announces exciting changes to the tournament structure with increased prize pools and regional representation.",
    author: "Alex Thompson",
    publishedAt: "6 hours ago",
    readTime: "4 min read",
    thumbnail: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=400&h=250&fit=crop",
    category: "Valorant",
    trending: true,
    views: "15.2K",
    comments: 387,
  },
];

const highlights = [
  {
    id: 1,
    title: "INSANE 1v5 Clutch in Grand Finals",
    game: "CS:GO",
    player: "s1mple",
    team: "NAVI",
    duration: "2:34",
    views: "1.2M",
    thumbnail: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=300&h=200&fit=crop",
    trending: true,
  },
  {
    id: 2,
    title: "Faker's Legendary Outplay Montage",
    game: "League of Legends",
    player: "Faker",
    team: "SKT T1",
    duration: "4:12",
    views: "856K",
    thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=300&h=200&fit=crop",
    trending: false,
  },
  {
    id: 3,
    title: "Perfect Breach Ultimate Combo",
    game: "Valorant",
    player: "TenZ",
    team: "Sentinels",
    duration: "1:47",
    views: "623K",
    thumbnail: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=300&h=200&fit=crop",
    trending: true,
  },
  {
    id: 4,
    title: "Pro Genji Gameplay Breakdown",
    game: "Overwatch 2",
    player: "Profit",
    team: "Seoul Dynasty",
    duration: "3:28",
    views: "445K",
    thumbnail: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=300&h=200&fit=crop",
    trending: false,
  },
];

export function NewsHighlights() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-gaming font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Latest News & Highlights
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Stay updated with breaking esports news and watch the most incredible plays from professional tournaments
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main News Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold">Breaking News</h3>
              <Button variant="outline" size="sm">
                <Newspaper className="h-4 w-4 mr-2" />
                View All
              </Button>
            </div>

            <div className="space-y-6">
              {newsArticles.map((article, index) => (
                <Card key={article.id} className={`group card-hover bg-card border-border overflow-hidden ${index === 0 ? 'lg:col-span-2' : ''}`}>
                  <CardContent className="p-0">
                    <div className={`grid ${index === 0 ? 'lg:grid-cols-2' : 'grid-cols-1'} gap-0`}>
                      {/* Image */}
                      <div className="relative aspect-video overflow-hidden">
                        <img
                          src={article.thumbnail}
                          alt={article.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute top-3 left-3 flex space-x-2">
                          <Badge variant="outline" className="text-white border-white/50">
                            {article.category}
                          </Badge>
                          {article.trending && (
                            <Badge className="bg-accent">
                              <TrendingUp className="h-3 w-3 mr-1" />
                              Trending
                            </Badge>
                          )}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        <h3 className={`font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2 ${index === 0 ? 'text-xl' : 'text-lg'}`}>
                          {article.title}
                        </h3>
                        <p className={`text-muted-foreground mb-4 line-clamp-3 ${index === 0 ? 'text-base' : 'text-sm'}`}>
                          {article.excerpt}
                        </p>

                        {/* Meta Info */}
                        <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                          <div className="flex items-center space-x-4">
                            <span>By {article.author}</span>
                            <div className="flex items-center space-x-1">
                              <Clock className="h-3 w-3" />
                              <span>{article.readTime}</span>
                            </div>
                          </div>
                          <span>{article.publishedAt}</span>
                        </div>

                        {/* Stats */}
                        <div className="flex items-center justify-between pt-4 border-t border-border">
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <span className="flex items-center space-x-1">
                              <Eye className="h-4 w-4" />
                              <span>{article.views}</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <MessageCircle className="h-4 w-4" />
                              <span>{article.comments}</span>
                            </span>
                          </div>
                          <Button variant="ghost" size="sm">
                            <Share className="h-4 w-4 mr-1" />
                            Share
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Highlights Sidebar */}
          <div className="lg:col-span-1">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold">Top Highlights</h3>
              <Button variant="outline" size="sm">
                View All
              </Button>
            </div>

            <div className="space-y-4">
              {highlights.map((highlight) => (
                <Card key={highlight.id} className="group card-hover bg-card border-border overflow-hidden">
                  <CardContent className="p-0">
                    <div className="flex space-x-3 p-3">
                      {/* Thumbnail */}
                      <div className="relative w-24 h-16 rounded-md overflow-hidden flex-shrink-0">
                        <img
                          src={highlight.thumbnail}
                          alt={highlight.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                          <Play className="h-4 w-4 text-white" />
                        </div>
                        <div className="absolute bottom-1 right-1">
                          <Badge variant="secondary" className="bg-black/70 text-white text-xs">
                            {highlight.duration}
                          </Badge>
                        </div>
                        {highlight.trending && (
                          <div className="absolute top-1 left-1">
                            <Badge className="bg-red-500 text-xs px-1 py-0">
                              HOT
                            </Badge>
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm line-clamp-2 group-hover:text-primary transition-colors mb-1">
                          {highlight.title}
                        </h4>
                        <div className="text-xs text-muted-foreground mb-2">
                          <span className="font-medium">{highlight.player}</span>
                          <span className="mx-1">•</span>
                          <span>{highlight.team}</span>
                        </div>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <Badge variant="outline" className="text-xs">
                            {highlight.game}
                          </Badge>
                          <span className="flex items-center space-x-1">
                            <Eye className="h-3 w-3" />
                            <span>{highlight.views}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Trending Topics */}
            <div className="mt-8">
              <h4 className="text-lg font-semibold mb-4">Trending Topics</h4>
              <div className="flex flex-wrap gap-2">
                {["World Championship", "Meta Update", "Roster Changes", "Tournament Format", "Prize Pool", "New Game Mode"].map((topic) => (
                  <Badge key={topic} variant="secondary" className="cursor-pointer hover:bg-primary/20 hover:text-primary transition-colors">
                    #{topic.replace(/\s+/g, '')}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
