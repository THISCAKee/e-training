"use client";

import { useState } from "react";
import type { Course } from "@/data/courses";
import type { HeroSlideItem, HeroStats } from "@/components/HeroCarousel";
import HomeModes from "@/components/HomeModes";
import PortalTopBar from "./PortalTopBar";
import FeaturedCoursesSection, {
  type HomeCategoryItem,
} from "./FeaturedCoursesSection";

type HomeInteractiveShellProps = {
  slides: HeroSlideItem[];
  stats: HeroStats;
  podcastCount: number;
  libraryTalkCount: number;
  courses: Course[];
  categories: HomeCategoryItem[];
};

export default function HomeInteractiveShell({
  slides,
  stats,
  podcastCount,
  libraryTalkCount,
  courses,
  categories,
}: HomeInteractiveShellProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");

  return (
    <>
      {/* Apple Store Canvas (#f5f5f7) with Soft Ambient Gradient Wash */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#e9eff6] via-[#f3f4f7] to-[#f5f5f7]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-sky-300/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-12 right-1/5 h-80 w-80 rounded-full bg-amber-300/20 blur-3xl"
        />

        <PortalTopBar slides={slides} />

        <HomeModes
          courseCount={stats.courseCount}
          podcastCount={podcastCount}
          libraryTalkCount={libraryTalkCount}
        />
      </div>

      <FeaturedCoursesSection
        courses={courses}
        categories={categories}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
    </>
  );
}
