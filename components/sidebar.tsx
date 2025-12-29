"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { CATEGORIES } from "@/lib/constants";
import {
  Library,
  Home,
  Plus,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";

function SidebarContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentCategory = searchParams.get("category");

  const navItems = [
    { href: "/", label: "Dashboard", icon: Home },
    { href: "/library", label: "Library", icon: Library },
  ];

  return (
    <>
      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href && !currentCategory;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}

        {/* Categories */}
        <div className="pt-4">
          <p className="px-3 text-xs font-semibold uppercase tracking-wider text-sidebar-foreground/60">
            Categories
          </p>
          <div className="mt-2 space-y-1">
            {CATEGORIES.map((category) => {
              const isActive = currentCategory === category.value;
              return (
                <Link
                  key={category.value}
                  href={`/library?category=${category.value}`}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  )}
                >
                  <span>{category.icon}</span>
                  {category.label}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Add Button */}
      <div className="border-t border-sidebar-border p-4">
        <Button asChild className="w-full">
          <Link href="/add">
            <Plus className="h-4 w-4 mr-2" />
            Add New
          </Link>
        </Button>
      </div>
    </>
  );
}

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-sidebar text-sidebar-foreground border-r border-sidebar-border">
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 items-center gap-2 border-b border-sidebar-border px-6">
          <BookOpen className="h-6 w-6" />
          <span className="text-xl font-bold font-serif">Librarium</span>
        </div>

        <Suspense fallback={<div className="p-4">Loading...</div>}>
          <SidebarContent />
        </Suspense>
      </div>
    </aside>
  );
}
