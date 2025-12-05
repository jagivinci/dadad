"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Zap,
  Twitter,
  Youtube,
  Instagram,
  Mail,
  Play,
  Users,
  Trophy,
  Newspaper,
  MessageSquare
} from "lucide-react";

const footerLinks = {
  platform: [
    { name: "Live Streams", href: "/live" },
    { name: "Teams", href: "/teams" },
    { name: "Tournaments", href: "/tournaments" },
    { name: "News", href: "/news" },
    { name: "Schedule", href: "/schedule" },
  ],
  games: [
    { name: "League of Legends", href: "/games/lol" },
    { name: "CS:GO", href: "/games/csgo" },
    { name: "Valorant", href: "/games/valorant" },
    { name: "Dota 2", href: "/games/dota2" },
    { name: "Overwatch 2", href: "/games/overwatch" },
  ],
  community: [
    { name: "Discord Server", href: "/discord" },
    { name: "Forums", href: "/forums" },
    { name: "Leaderboards", href: "/leaderboards" },
    { name: "Fantasy League", href: "/fantasy" },
    { name: "Predictions", href: "/predictions" },
  ],
  support: [
    { name: "Help Center", href: "/help" },
    { name: "Contact Us", href: "/contact" },
    { name: "Bug Reports", href: "/bugs" },
    { name: "Feedback", href: "/feedback" },
    { name: "API Docs", href: "/api" },
  ],
};

const socialLinks = [
  { name: "Twitter", icon: Twitter, href: "https://twitter.com/streamarena", followers: "245K" },
  { name: "YouTube", icon: Youtube, href: "https://youtube.com/streamarena", followers: "892K" },
  { name: "Instagram", icon: Instagram, href: "https://instagram.com/streamarena", followers: "123K" },
  { name: "Discord", icon: MessageSquare, href: "https://discord.gg/streamarena", followers: "78K" },
];

export function Footer() {
  return (
    <footer className="bg-gaming-gradient border-t border-border">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="relative">
                <Zap className="h-8 w-8 text-primary neon-glow" />
                <div className="absolute -top-1 -right-1 h-3 w-3 bg-accent rounded-full animate-pulse" />
              </div>
              <span className="text-xl font-gaming font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                StreamArena
              </span>
            </Link>
            <p className="text-muted-foreground mb-6 max-w-sm">
              The ultimate destination for esports streaming, news, and community. Watch live tournaments, follow your favorite teams, and stay connected with the gaming world.
            </p>

            {/* Newsletter Signup */}
            <div className="space-y-3">
              <h4 className="font-semibold text-sm">Stay Updated</h4>
              <div className="flex space-x-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 bg-card border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <Button size="sm">
                  <Mail className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="font-semibold mb-4 flex items-center space-x-2">
              <Play className="h-4 w-4 text-primary" />
              <span>Platform</span>
            </h3>
            <ul className="space-y-2">
              {footerLinks.platform.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Games Links */}
          <div>
            <h3 className="font-semibold mb-4 flex items-center space-x-2">
              <Trophy className="h-4 w-4 text-primary" />
              <span>Games</span>
            </h3>
            <ul className="space-y-2">
              {footerLinks.games.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community Links */}
          <div>
            <h3 className="font-semibold mb-4 flex items-center space-x-2">
              <Users className="h-4 w-4 text-primary" />
              <span>Community</span>
            </h3>
            <ul className="space-y-2">
              {footerLinks.community.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="font-semibold mb-4 flex items-center space-x-2">
              <Newspaper className="h-4 w-4 text-primary" />
              <span>Support</span>
            </h3>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Media Section */}
        <div className="py-8 border-t border-border">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
            <div>
              <h4 className="font-semibold mb-3">Follow StreamArena</h4>
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <Link
                    key={social.name}
                    href={social.href}
                    className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors group"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <social.icon className="h-5 w-5 group-hover:scale-110 transition-transform" />
                    <div className="hidden md:block">
                      <span className="text-sm font-medium">{social.name}</span>
                      <Badge variant="secondary" className="ml-2 text-xs">
                        {social.followers}
                      </Badge>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Live Stats */}
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <div className="text-center">
                <div className="font-bold text-primary">142</div>
                <div>Live Streams</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-primary">1.2M</div>
                <div>Active Viewers</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-primary">24</div>
                <div>Ongoing Tournaments</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="py-6 border-t border-border flex flex-col md:flex-row items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
            <span>© 2024 StreamArena. All rights reserved.</span>
            <div className="flex items-center space-x-4">
              <Link href="/privacy" className="hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-primary transition-colors">
                Terms of Service
              </Link>
              <Link href="/cookies" className="hover:text-primary transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <span>Powered by</span>
            <Badge variant="outline" className="text-primary border-primary/50">
              StreamTech™
            </Badge>
          </div>
        </div>
      </div>
    </footer>
  );
}
