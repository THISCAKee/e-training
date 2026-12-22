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
      className="scroll-mt-24 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id="featured-courses-heading"
              className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            >
              หลักสูตรแนะนำและมาใหม่
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              กรองตามหมวดหมู่หรือค้นหาชื่อหลักสูตรที่ต้องการ เพื่อเริ่มต้นพัฒนาทักษะได้ทันที
            </p>
          </div>

          {/* Synchronized Inline Search */}
          <div className="relative w-full lg:w-80">
            <Search
              size={16}
              className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="กรองหลักสูตรในหน้านี้..."
              aria-label="กรองหลักสูตรในหน้านี้"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-9 pl-10 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-amber-500 focus:bg-white focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="ล้างคำค้นหา"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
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
          className="mt-7 flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            onClick={() => onSelectCategory("ALL")}
            aria-pressed={selectedCategory === "ALL"}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${selectedCategory === "ALL"
                ? "bg-slate-900 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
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
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${isActive
                    ? "bg-amber-500 text-slate-950 font-semibold shadow-xs"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-amber-300 hover:bg-amber-50/50 hover:text-slate-900"
                  }`}
              >
                {category.name}
                {category.courseCount > 0 && (
                  <span
                    className={`ml-1.5 text-xs ${isActive ? "text-slate-900/80" : "text-slate-400"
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
          <div className="mt-8 rounded-[20px] border border-slate-200 bg-slate-50 p-12 text-center">
            <p className="text-base font-semibold text-slate-900">
              {isFiltering
                ? "ไม่พบหลักสูตรที่ตรงกับเงื่อนไขการค้นหา"
                : "ยังไม่มีหลักสูตรในขณะนี้"}
            </p>
            <p className="mt-1.5 text-sm text-slate-600">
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
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
              >
                แสดงหลักสูตรทั้งหมด
              </button>
            )}
          </div>
        )}

        <div className="mt-10 flex justify-center">
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-900 hover:bg-slate-900 hover:text-white"
          >
            <span>ดูหลักสูตรทั้งหมด</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
