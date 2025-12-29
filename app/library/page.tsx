import { getMedia } from "@/app/actions/media";
import { MediaCard } from "@/components/media-card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CATEGORIES, STATUSES, getCategoryInfo } from "@/lib/constants";
import { Category, Status, Media } from "@/lib/types";
import { Library, Plus } from "lucide-react";
import Link from "next/link";

interface LibraryPageProps {
  searchParams: Promise<{
    category?: Category;
    status?: Status;
    search?: string;
  }>;
}

export default async function LibraryPage({ searchParams }: LibraryPageProps) {
  const params = await searchParams;
  const media = await getMedia({
    category: params.category,
    status: params.status,
    search: params.search,
  });

  const categoryInfo = params.category
    ? getCategoryInfo(params.category)
    : null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold font-serif">
            {categoryInfo ? (
              <>
                {categoryInfo.icon} {categoryInfo.label}
              </>
            ) : (
              "Library"
            )}
          </h1>
          <p className="text-muted-foreground">
            {media.length} item{media.length !== 1 ? "s" : ""} found
          </p>
        </div>
        <Button asChild>
          <Link href="/add">
            <Plus className="h-4 w-4 mr-2" />
            Add New
          </Link>
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <form className="contents">
          <Select
            name="category"
            defaultValue={params.category || "all"}
          >
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {CATEGORIES.map((cat) => (
                <SelectItem key={cat.value} value={cat.value}>
                  {cat.icon} {cat.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            name="status"
            defaultValue={params.status || "all"}
          >
            <SelectTrigger className="w-full sm:w-44">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              {STATUSES.map((status) => (
                <SelectItem key={status.value} value={status.value}>
                  {status.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </form>

        {/* Clear Filters */}
        {(params.category || params.status || params.search) && (
          <Button variant="ghost" asChild>
            <Link href="/library">Clear Filters</Link>
          </Button>
        )}
      </div>

      {/* Media Grid */}
      {media.length > 0 ? (
        <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {media.map((item: Media) => (
            <MediaCard key={item.id} media={item} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Library className="h-16 w-16 text-muted-foreground mb-4" />
          <h3 className="text-xl font-semibold">No media found</h3>
          <p className="text-muted-foreground mb-4">
            {params.search || params.category || params.status
              ? "Try adjusting your filters"
              : "Start by adding your first media"}
          </p>
          <Button asChild>
            <Link href="/add">
              <Plus className="h-4 w-4 mr-2" />
              Add New Media
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}
