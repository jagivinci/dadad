"use client";

import { cn } from "@/lib/utils";
import { Zap } from "lucide-react";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  text?: string;
}

const sizeClasses = {
  sm: "h-4 w-4",
  md: "h-6 w-6",
  lg: "h-8 w-8",
  xl: "h-12 w-12"
};

export function LoadingSpinner({ size = "md", className, text }: LoadingSpinnerProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center space-y-2", className)}>
      <div className="relative">
        <Zap className={cn(
          sizeClasses[size],
          "animate-spin text-primary neon-glow"
        )} />
        <div className="absolute -top-1 -right-1 h-3 w-3 bg-accent rounded-full animate-pulse" />
      </div>
      {text && (
        <p className="text-sm text-muted-foreground animate-pulse">{text}</p>
      )}
    </div>
  );
}

export function StreamCardSkeleton() {
  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="aspect-video bg-muted animate-pulse" />
      <div className="p-4 space-y-3">
        <div className="flex space-x-2">
          <div className="h-4 bg-muted rounded w-16 animate-pulse" />
          <div className="h-4 bg-muted rounded w-20 animate-pulse" />
        </div>
        <div className="h-5 bg-muted rounded w-3/4 animate-pulse" />
        <div className="flex items-center justify-between">
          <div className="h-4 bg-muted rounded w-24 animate-pulse" />
          <div className="h-4 bg-muted rounded w-16 animate-pulse" />
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div className="h-4 bg-muted rounded w-20 animate-pulse" />
          <div className="h-6 bg-muted rounded w-12 animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export function TeamCardSkeleton() {
  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="h-12 w-12 bg-muted rounded-lg animate-pulse" />
          <div>
            <div className="h-5 bg-muted rounded w-24 animate-pulse mb-2" />
            <div className="h-3 bg-muted rounded w-16 animate-pulse" />
          </div>
        </div>
        <div className="h-4 bg-muted rounded w-16 animate-pulse" />
      </div>

      <div className="h-4 bg-muted rounded w-20 animate-pulse mb-4" />

      <div className="space-y-3 mb-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex justify-between items-center">
            <div className="h-3 bg-muted rounded w-16 animate-pulse" />
            <div className="h-3 bg-muted rounded w-12 animate-pulse" />
          </div>
        ))}
      </div>

      <div className="mb-4">
        <div className="h-3 bg-muted rounded w-20 animate-pulse mb-2" />
        <div className="flex space-x-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-6 w-6 bg-muted rounded-full animate-pulse" />
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="h-3 bg-muted rounded w-24 animate-pulse" />
        <div className="h-6 bg-muted rounded w-12 animate-pulse" />
      </div>
    </div>
  );
}

export function NewsCardSkeleton() {
  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="aspect-video bg-muted animate-pulse" />
      <div className="p-6">
        <div className="flex space-x-2 mb-2">
          <div className="h-4 bg-muted rounded w-20 animate-pulse" />
          <div className="h-4 bg-muted rounded w-16 animate-pulse" />
        </div>
        <div className="h-6 bg-muted rounded w-full animate-pulse mb-3" />
        <div className="h-4 bg-muted rounded w-5/6 animate-pulse mb-2" />
        <div className="h-4 bg-muted rounded w-4/6 animate-pulse mb-4" />

        <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
          <div className="flex items-center space-x-4">
            <div className="h-3 bg-muted rounded w-16 animate-pulse" />
            <div className="h-3 bg-muted rounded w-12 animate-pulse" />
          </div>
          <div className="h-3 bg-muted rounded w-16 animate-pulse" />
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center space-x-4">
            <div className="h-3 bg-muted rounded w-12 animate-pulse" />
            <div className="h-3 bg-muted rounded w-12 animate-pulse" />
          </div>
          <div className="h-6 bg-muted rounded w-12 animate-pulse" />
        </div>
      </div>
    </div>
  );
}
