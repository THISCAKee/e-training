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
      {/* Luminous Refractive Gradient Canvas for Apple iOS Clear Liquid Glass */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#cfe0f5] via-[#eaeff6] to-[#f8dfba]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-16 h-[28rem] w-[28rem] rounded-full bg-[#38bdf8]/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-28 right-[-6rem] h-[30rem] w-[30rem] rounded-full bg-[#f59e0b]/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-1/3 h-[26rem] w-[26rem] rounded-full bg-[#6366f1]/22 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#f5f5f7]"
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
