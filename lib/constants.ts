import { CategoryInfo, StatusInfo } from "./types";

export const CATEGORIES: CategoryInfo[] = [
  { value: "MOVIE", label: "Movie", icon: "🎬" },
  { value: "ANIME", label: "Anime", icon: "🎌" },
  { value: "DONGHUA", label: "Donghua", icon: "🐉" },
  { value: "KDRAMA", label: "K-Drama", icon: "🇰🇷" },
  { value: "CDRAMA", label: "C-Drama", icon: "🇨🇳" },
  { value: "MANGA", label: "Manga", icon: "📖" },
  { value: "MANHWA", label: "Manhwa", icon: "📚" },
  { value: "MANHUA", label: "Manhua", icon: "📕" },
  { value: "NOVEL", label: "Novel", icon: "📗" },
];

export const STATUSES: StatusInfo[] = [
  { value: "WATCHING", label: "Watching/Reading", color: "text-blue-500" },
  { value: "COMPLETED", label: "Completed", color: "text-green-500" },
  { value: "ON_HOLD", label: "On Hold", color: "text-yellow-500" },
  { value: "DROPPED", label: "Dropped", color: "text-red-500" },
  { value: "PLAN_TO_WATCH", label: "Plan to Watch/Read", color: "text-gray-500" },
];

export const getCategoryInfo = (category: string): CategoryInfo | undefined => {
  return CATEGORIES.find((c) => c.value === category);
};

export const getStatusInfo = (status: string): StatusInfo | undefined => {
  return STATUSES.find((s) => s.value === status);
};
