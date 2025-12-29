export type Category =
  | "MOVIE"
  | "ANIME"
  | "DONGHUA"
  | "KDRAMA"
  | "CDRAMA"
  | "MANGA"
  | "MANHWA"
  | "MANHUA"
  | "NOVEL";

export type Status =
  | "WATCHING"
  | "COMPLETED"
  | "ON_HOLD"
  | "DROPPED"
  | "PLAN_TO_WATCH";

export interface Media {
  id: string;
  title: string;
  coverUrl: string | null;
  category: Category;
  status: Status;
  rating: number | null;
  notes: string | null;
  startDate: Date | null;
  endDate: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface MediaFormData {
  title: string;
  coverUrl?: string;
  category: Category;
  status: Status;
  rating?: number;
  notes?: string;
  startDate?: string;
  endDate?: string;
}

export interface CategoryInfo {
  value: Category;
  label: string;
  icon: string;
}

export interface StatusInfo {
  value: Status;
  label: string;
  color: string;
}
