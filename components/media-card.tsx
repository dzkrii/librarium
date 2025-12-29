"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { getCategoryInfo, getStatusInfo } from "@/lib/constants";
import { Media } from "@/lib/types";
import { Star, ImageOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface MediaCardProps {
  media: Media;
}

export function MediaCard({ media }: MediaCardProps) {
  const categoryInfo = getCategoryInfo(media.category);
  const statusInfo = getStatusInfo(media.status);

  return (
    <Link href={`/edit/${media.id}`}>
      <Card className="group overflow-hidden transition-all hover:shadow-lg hover:scale-[1.02] cursor-pointer">
        {/* Cover Image */}
        <div className="relative aspect-[2/3] overflow-hidden bg-muted">
          {media.coverUrl ? (
            <Image
              src={media.coverUrl}
              alt={media.title}
              fill
              className="object-cover transition-transform group-hover:scale-105"
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <ImageOff className="h-12 w-12 text-muted-foreground" />
            </div>
          )}
          {/* Category Badge */}
          <div className="absolute top-2 left-2 rounded-md bg-background/80 backdrop-blur-sm px-2 py-1 text-xs font-medium">
            {categoryInfo?.icon} {categoryInfo?.label}
          </div>
          {/* Rating Badge */}
          {media.rating && (
            <div className="absolute top-2 right-2 flex items-center gap-1 rounded-md bg-background/80 backdrop-blur-sm px-2 py-1 text-xs font-medium">
              <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
              {media.rating}/10
            </div>
          )}
        </div>

        <CardContent className="p-4">
          <h3 className="font-semibold line-clamp-2 min-h-[2.5rem]">
            {media.title}
          </h3>
          <div className="mt-2 flex items-center gap-2">
            <span
              className={cn(
                "text-xs font-medium",
                statusInfo?.color
              )}
            >
              {statusInfo?.label}
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
