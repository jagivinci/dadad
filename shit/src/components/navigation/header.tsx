"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Play,
  Users,
  Trophy,
  Newspaper,
  User,
  Menu,
  Search,
  Bell,
  Settings,
  Zap,
} from "lucide-react";

const navigation = [
  { name: "Live", href: "/live", icon: Play, badge: "12" },
  { name: "Teams", href: "/teams", icon: Users },
  { name: "Tournaments", href: "/tournaments", icon: Trophy },
  { name: "News", href: "/news", icon: Newspaper },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <div className="relative">
            <Zap className="h-8 w-8 text-primary neon-glow" />
            <div className="absolute -top-1 -right-1 h-3 w-3 bg-accent rounded-full animate-pulse" />
          </div>
          <span className="text-xl font-gaming font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            StreamArena
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center space-x-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors group"
            >
              <item.icon className="h-4 w-4 group-hover:text-primary transition-colors" />
              <span>{item.name}</span>
              {item.badge && (
                <Badge variant="secondary" className="bg-primary/20 text-primary text-xs">
                  {item.badge}
                </Badge>
              )}
            </Link>
          ))}
        </div>

        {/* Right Side - Search, Notifications, Profile */}
        <div className="flex items-center space-x-4">
          {/* Search Button */}
          <Button variant="ghost" size="icon" className="hidden md:flex">
            <Search className="h-4 w-4" />
          </Button>

          {/* Notifications */}
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-4 w-4" />
            <span className="absolute -top-1 -right-1 h-3 w-3 bg-accent rounded-full live-pulse" />
          </Button>

          {/* User Profile */}
          <div className="hidden md:flex items-center space-x-2">
            <Avatar className="h-8 w-8 ring-2 ring-primary/20">
              <AvatarImage src="/placeholder-avatar.jpg" alt="User" />
              <AvatarFallback className="bg-primary/20 text-primary">U</AvatarFallback>
            </Avatar>
            <div className="hidden lg:block">
              <p className="text-sm font-medium">GamerPro</p>
              <p className="text-xs text-muted-foreground">Level 42</p>
            </div>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden touch-manipulation">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 bg-background border-border p-0">
              <div className="flex flex-col h-full">
                {/* Mobile Header */}
                <div className="flex items-center space-x-3 p-6 pb-4 border-b border-border">
                  <Avatar className="h-12 w-12 ring-2 ring-primary/20">
                    <AvatarImage src="/placeholder-avatar.jpg" alt="User" />
                    <AvatarFallback className="bg-primary/20 text-primary">U</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-medium">GamerPro</p>
                    <p className="text-sm text-muted-foreground">Level 42 • Pro Player</p>
                  </div>
                </div>

                {/* Mobile Navigation */}
                <div className="flex-1 overflow-y-auto py-2">
                  <div className="px-6 mb-4">
                    <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                      Platform
                    </h3>
                    <div className="space-y-1">
                      {navigation.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className="flex items-center justify-between p-3 rounded-lg hover:bg-card active:bg-card/80 transition-colors group touch-manipulation"
                        >
                          <div className="flex items-center space-x-3">
                            <item.icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                            <span className="font-medium">{item.name}</span>
                          </div>
                          {item.badge && (
                            <Badge variant="secondary" className="bg-primary/20 text-primary text-xs">
                              {item.badge}
                            </Badge>
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Mobile Quick Actions */}
                  <div className="px-6 mb-4">
                    <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                      Quick Actions
                    </h3>
                    <div className="space-y-1">
                      <Link
                        href="/search"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center space-x-3 p-3 rounded-lg hover:bg-card active:bg-card/80 transition-colors touch-manipulation"
                      >
                        <Search className="h-5 w-5 text-muted-foreground" />
                        <span className="font-medium">Search</span>
                      </Link>
                      <Link
                        href="/notifications"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center justify-between p-3 rounded-lg hover:bg-card active:bg-card/80 transition-colors touch-manipulation"
                      >
                        <div className="flex items-center space-x-3">
                          <Bell className="h-5 w-5 text-muted-foreground" />
                          <span className="font-medium">Notifications</span>
                        </div>
                        <span className="h-2 w-2 bg-accent rounded-full" />
                      </Link>
                    </div>
                  </div>

                  {/* Mobile Live Stats */}
                  <div className="px-6 mb-4">
                    <div className="bg-card/50 rounded-lg p-4 border border-border">
                      <h4 className="text-sm font-semibold mb-3">Platform Stats</h4>
                      <div className="grid grid-cols-2 gap-3 text-center">
                        <div>
                          <div className="text-lg font-bold text-primary">142</div>
                          <div className="text-xs text-muted-foreground">Live Streams</div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-primary">1.2M</div>
                          <div className="text-xs text-muted-foreground">Viewers</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mobile Footer */}
                <div className="border-t border-border p-6 pt-4">
                  <Link
                    href="/settings"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center space-x-3 p-3 rounded-lg hover:bg-card active:bg-card/80 transition-colors touch-manipulation mb-3"
                  >
                    <Settings className="h-5 w-5 text-muted-foreground" />
                    <span className="font-medium">Settings</span>
                  </Link>
                  <div className="text-xs text-muted-foreground text-center">
                    StreamArena v2.0 • © 2024
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
