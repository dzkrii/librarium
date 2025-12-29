import { getStats } from "@/app/actions/media";
import { StatsCard } from "@/components/stats-card";
import { MediaCard } from "@/components/media-card";
import { CATEGORIES } from "@/lib/constants";
import {
  Library,
  CheckCircle,
  Clock,
  TrendingUp,
} from "lucide-react";
import { Media } from "@/lib/types";

export default async function Home() {
  const stats = await getStats();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold font-serif">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to your personal media library
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Media"
          value={stats.total}
          icon={Library}
          description="Items in your library"
        />
        <StatsCard
          title="Completed"
          value={stats.byStatus["COMPLETED"] || 0}
          icon={CheckCircle}
          description="Finished watching/reading"
        />
        <StatsCard
          title="In Progress"
          value={stats.byStatus["WATCHING"] || 0}
          icon={Clock}
          description="Currently watching/reading"
        />
        <StatsCard
          title="Plan to Watch"
          value={stats.byStatus["PLAN_TO_WATCH"] || 0}
          icon={TrendingUp}
          description="On your watchlist"
        />
      </div>

      {/* Category Breakdown */}
      <div>
        <h2 className="text-xl font-semibold mb-4">By Category</h2>
        <div className="grid gap-3 grid-cols-3 md:grid-cols-5 lg:grid-cols-9">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.value}
              className="flex flex-col items-center gap-2 p-4 rounded-lg bg-card border"
            >
              <span className="text-2xl">{cat.icon}</span>
              <span className="text-xs text-muted-foreground">{cat.label}</span>
              <span className="text-lg font-bold">
                {stats.byCategory[cat.value] || 0}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Additions */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Recent Additions</h2>
        {stats.recentMedia.length > 0 ? (
          <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {stats.recentMedia.map((media: Media) => (
              <MediaCard key={media.id} media={media} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Library className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold">No media yet</h3>
            <p className="text-muted-foreground">
              Start by adding your first movie, anime, or book!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
