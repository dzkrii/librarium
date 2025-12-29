"use server";

import { prisma } from "@/lib/db";
import { Category, Status, MediaFormData } from "@/lib/types";
import { revalidatePath } from "next/cache";

export async function getMedia(filters?: {
  category?: Category;
  status?: Status;
  search?: string;
}) {
  const where: Record<string, unknown> = {};

  if (filters?.category) {
    where.category = filters.category;
  }

  if (filters?.status) {
    where.status = filters.status;
  }

  if (filters?.search) {
    where.title = {
      contains: filters.search,
      mode: "insensitive",
    };
  }

  return prisma.media.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });
}

export async function getMediaById(id: string) {
  return prisma.media.findUnique({
    where: { id },
  });
}

export async function createMedia(data: MediaFormData) {
  const media = await prisma.media.create({
    data: {
      title: data.title,
      coverUrl: data.coverUrl || null,
      category: data.category,
      status: data.status,
      rating: data.rating || null,
      notes: data.notes || null,
      startDate: data.startDate ? new Date(data.startDate) : null,
      endDate: data.endDate ? new Date(data.endDate) : null,
    },
  });

  revalidatePath("/");
  revalidatePath("/library");

  return media;
}

export async function updateMedia(id: string, data: MediaFormData) {
  const media = await prisma.media.update({
    where: { id },
    data: {
      title: data.title,
      coverUrl: data.coverUrl || null,
      category: data.category,
      status: data.status,
      rating: data.rating || null,
      notes: data.notes || null,
      startDate: data.startDate ? new Date(data.startDate) : null,
      endDate: data.endDate ? new Date(data.endDate) : null,
    },
  });

  revalidatePath("/");
  revalidatePath("/library");

  return media;
}

export async function deleteMedia(id: string) {
  await prisma.media.delete({
    where: { id },
  });

  revalidatePath("/");
  revalidatePath("/library");
}

export async function getStats() {
  const [total, byCategory, byStatus, recentMedia] = await Promise.all([
    prisma.media.count(),
    prisma.media.groupBy({
      by: ["category"],
      _count: { category: true },
    }),
    prisma.media.groupBy({
      by: ["status"],
      _count: { status: true },
    }),
    prisma.media.findMany({
      take: 6,
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return {
    total,
    byCategory: byCategory.reduce(
      (acc, item) => {
        acc[item.category] = item._count.category;
        return acc;
      },
      {} as Record<string, number>
    ),
    byStatus: byStatus.reduce(
      (acc, item) => {
        acc[item.status] = item._count.status;
        return acc;
      },
      {} as Record<string, number>
    ),
    recentMedia,
  };
}
