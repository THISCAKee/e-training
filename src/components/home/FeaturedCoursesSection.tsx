"use client";

import Link from "next/link";
import { ArrowRight, Search, X } from "lucide-react";
import type { Course } from "@/data/courses";
import CourseCard from "@/components/CourseCard";

export type HomeCategoryItem = {
  id: number;
  name: string;
  courseCount: number;
};

type FeaturedCoursesSectionProps = {
  courses: Course[];
  categories: HomeCategoryItem[];
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
};

export default function FeaturedCoursesSection({
  courses,
  categories,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
}: FeaturedCoursesSectionProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isFiltering = normalizedQuery.length > 0 || selectedCategory !== "ALL";

  const filteredCourses = courses.filter((course) => {
    const matchesCategory =
      selectedCategory === "ALL" || course.category?.name === selectedCategory;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    const haystack = [
      course.title,
      course.description,
      course.category?.name ?? "",
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });

  const visibleCourses = isFiltering
    ? filteredCourses
    : filteredCourses.slice(0, 8);

  return (
    <section
      id="featured-courses"
      aria-labelledby="featured-courses-heading"
      className="scroll-mt-24 bg-[#f5f5f7] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id="featured-courses-heading"
              className="text-lg font-semibold tracking-[-0.015em] text-[#1d1d1f] sm:text-xl"
            >
              คอร์ส AI-Training{" "}
              <span className="font-normal text-[#6e6e73]">
                · หลักสูตรแนะนำและมาใหม่
              </span>
            </h2>
          </div>

          {/* Clean Apple-Style Search Input */}
          <div className="relative w-full lg:w-72">
            <Search
              size={15}
              className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#6e6e73]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="ค้นหาคอร์ส..."
              aria-label="กรองหลักสูตรในหน้านี้"
              className="w-full rounded-full bg-white py-2.5 pr-9 pl-10 text-sm text-[#1d1d1f] shadow-[0_2px_8px_rgba(0,0,0,0.05)] placeholder:text-[#86868b] focus:outline-2 focus:outline-[#0066cc]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="ล้างคำค้นหา"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1 text-[#6e6e73] hover:bg-[#f5f5f7]"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          role="group"
          aria-label="กรองหลักสูตรตามหมวดหมู่"
          className="mt-6 flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            onClick={() => onSelectCategory("ALL")}
            aria-pressed={selectedCategory === "ALL"}
            className={`rounded-full px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
              selectedCategory === "ALL"
                ? "bg-[#1d1d1f] text-white shadow-xs"
                : "bg-white text-[#1d1d1f] shadow-[0_1px_4px_rgba(0,0,0,0.05)] hover:bg-[#e8e8ed]"
            }`}
          >
            ทั้งหมด ({courses.length})
          </button>

          {categories.map((category) => {
            const isActive = selectedCategory === category.name;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.name)}
                aria-pressed={isActive}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                  isActive
                    ? "bg-[#1d1d1f] text-white shadow-xs"
                    : "bg-white text-[#1d1d1f] shadow-[0_1px_4px_rgba(0,0,0,0.05)] hover:bg-[#e8e8ed]"
                }`}
              >
                {category.name}
                {category.courseCount > 0 && (
                  <span
                    className={`ml-1.5 text-xs ${
                      isActive ? "text-white/75" : "text-[#6e6e73]"
                    }`}
                  >
                    {category.courseCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Course Cards Grid */}
        {visibleCourses.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visibleCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-[20px] bg-white p-12 text-center shadow-[2px_4px_12px_rgba(0,0,0,0.05)]">
            <p className="text-base font-semibold text-[#1d1d1f]">
              {isFiltering
                ? "ไม่พบหลักสูตรที่ตรงกับเงื่อนไขการค้นหา"
                : "ยังไม่มีหลักสูตรในขณะนี้"}
            </p>
            <p className="mt-1.5 text-sm text-[#6e6e73]">
              {isFiltering
                ? "ลองเปลี่ยนคำค้นหาหรือเลือกดูหมวดหมู่ทั้งหมด"
                : "โปรดติดตามหลักสูตรใหม่ได้เร็ว ๆ นี้"}
            </p>
            {isFiltering && (
              <button
                type="button"
                onClick={() => {
                  onSearchChange("");
                  onSelectCategory("ALL");
                }}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1d1d1f] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-black"
              >
                แสดงหลักสูตรทั้งหมด
              </button>
            )}
          </div>
        )}

        <div className="mt-10 flex justify-center">
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-6 py-3 text-sm font-medium text-[#1d1d1f] shadow-[0_2px_10px_rgba(0,0,0,0.06)] transition-all hover:bg-[#1d1d1f] hover:text-white"
          >
            <span>ดูหลักสูตรทั้งหมด</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
