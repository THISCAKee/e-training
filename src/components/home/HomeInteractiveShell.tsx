"use client";

import { useState } from "react";
import type { Course } from "@/data/courses";
import HeroCarousel, {
  type HeroSlideItem,
  type HeroStats,
} from "@/components/HeroCarousel";
import HomeModes from "@/components/HomeModes";
import FeaturedCoursesSection, {
  type HomeCategoryItem,
} from "./FeaturedCoursesSection";

type HomeInteractiveShellProps = {
  slides: HeroSlideItem[];
  stats: HeroStats;
  podcastCount: number;
  courses: Course[];
  categories: HomeCategoryItem[];
};

export default function HomeInteractiveShell({
  slides,
  stats,
  podcastCount,
  courses,
  categories,
}: HomeInteractiveShellProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");

  function handleHeroSearchSubmit() {
    const target = document.getElementById("featured-courses");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <HeroCarousel
        slides={slides}
        stats={stats}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleHeroSearchSubmit}
      />

      <HomeModes courseCount={stats.courseCount} podcastCount={podcastCount} />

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
