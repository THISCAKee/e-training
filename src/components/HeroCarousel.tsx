"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Search,
  Users,
  X,
} from "lucide-react";

export type HeroSlideItem = {
  id: number;
  title: string;
  subtitle?: string | null;
  imageUrl: string;
  linkUrl: string;
};

export type HeroStats = {
  courseCount: number;
  learnerCount: number;
  certificateCount: number;
};

type HeroCarouselProps = {
  slides?: HeroSlideItem[];
  stats?: HeroStats;
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
  onSearchSubmit?: () => void;
};

const DEFAULT_SLIDE: HeroSlideItem = {
  id: 0,
  title: "ยกระดับทักษะ AI และดิจิทัล พร้อมรับเกียรติบัตร",
  subtitle:
    "เรียนรู้ผ่านหลักสูตรออนไลน์ที่ออกแบบสำหรับนิสิต บุคลากร และผู้สนใจ ครอบคลุมงานสร้างสรรค์ ชีวิตประจำวัน และงานวิจัย",
  imageUrl: "/bg-hero.jpg",
  linkUrl: "/courses",
};

function formatStat(value: number): string {
  return value.toLocaleString("th-TH");
}

export default function HeroCarousel({
  slides = [],
  stats = { courseCount: 0, learnerCount: 0, certificateCount: 0 },
  searchQuery = "",
  onSearchChange,
  onSearchSubmit,
}: HeroCarouselProps) {
  const effectiveSlides = slides.length > 0 ? slides : [DEFAULT_SLIDE];
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const safeIndex = activeIndex < effectiveSlides.length ? activeIndex : 0;
  const activeSlide = effectiveSlides[safeIndex];
  const hasMultipleSlides = effectiveSlides.length > 1;

  useEffect(() => {
    if (!hasMultipleSlides || isPaused) return;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % effectiveSlides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [hasMultipleSlides, isPaused, effectiveSlides.length]);

  function handlePrev() {
    setActiveIndex(
      (prev) => (prev - 1 + effectiveSlides.length) % effectiveSlides.length
    );
  }

  function handleNext() {
    setActiveIndex((prev) => (prev + 1) % effectiveSlides.length);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearchSubmit?.();
  }

  return (
    <section
      aria-label="แบนเนอร์หลักและค้นหาหลักสูตร"
      className="relative overflow-hidden bg-slate-900 text-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Slide Image */}
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={activeSlide.id}
          src={activeSlide.imageUrl || "/bg-hero.jpg"}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover opacity-40 transition-opacity duration-500"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-slate-950/92 via-slate-900/82 to-slate-900/65"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pt-14 pb-12 sm:pt-18 sm:pb-16 lg:pt-20 lg:pb-18">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left: Slide Content + Quick Search */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-amber-300 backdrop-blur-md">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-amber-400"
              />
              <span>MSU SMARTLEARNING · สำนักวิทยบริการ มหาวิทยาลัยมหาสารคาม</span>
            </div>

            <h1 className="mt-5 text-3xl font-bold leading-[1.2] tracking-tight text-white sm:text-5xl">
              {activeSlide.title}
            </h1>

            {activeSlide.subtitle && (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                {activeSlide.subtitle}
              </p>
            )}

            {/* Quick Course Search */}
            <form
              onSubmit={handleSubmit}
              role="search"
              aria-label="ค้นหาหลักสูตรด่วน"
              className="mt-8 max-w-xl"
            >
              <div className="flex flex-col gap-2 rounded-[16px] border border-white/20 bg-white/12 p-2 backdrop-blur-md sm:flex-row sm:items-center">
                <div className="relative flex flex-1 items-center">
                  <Search
                    size={18}
                    className="pointer-events-none absolute left-3.5 text-slate-300"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(event) => onSearchChange?.(event.target.value)}
                    placeholder="ค้นหาหลักสูตร เช่น AI, วิจัย, ออกแบบ..."
                    aria-label="ค้นหาชื่อหลักสูตรหรือหมวดหมู่"
                    className="w-full rounded-xl bg-white/95 py-3 pr-9 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-2 focus:outline-amber-500"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => onSearchChange?.("")}
                      aria-label="ล้างคำค้นหา"
                      className="absolute right-2.5 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                    >
                      <X size={15} />
                    </button>
                  )}
                </div>
                <button
                  type="submit"
                  className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                >
                  ค้นหาหลักสูตร
                </button>
              </div>
            </form>

            {/* Quick Jump to 4 Core Pillars */}
            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-medium">
              <a
                href="#featured-courses"
                className="rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1.5 text-amber-200 transition-colors hover:bg-amber-500/25"
              >
                คอร์ส AI-Training
              </a>
              <Link
                href="/library-talk"
                className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-slate-100 transition-colors hover:border-amber-400/50 hover:text-amber-200"
              >
                MSU Library Talk
              </Link>
              <Link
                href="/podcasts"
                className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-slate-100 transition-colors hover:border-amber-400/50 hover:text-amber-200"
              >
                Void Podcast
              </Link>
              <a
                href="http://202.28.34.38/elearning/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-slate-100 transition-colors hover:border-amber-400/50 hover:text-amber-200"
              >
                E-Learning
              </a>
              {activeSlide.linkUrl && activeSlide.linkUrl !== "/courses" && (
                <Link
                  href={activeSlide.linkUrl}
                  className="inline-flex items-center gap-1 px-2 py-1.5 font-semibold text-amber-300 transition-colors hover:text-amber-200"
                >
                  <span>ดูรายละเอียดสไลด์</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>

          {/* Right: Glassmorphic Slide Card & Switcher */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[20px] border border-white/15 bg-white/10 p-3 backdrop-blur-md shadow-xl">
              <Link
                href={activeSlide.linkUrl || "/courses"}
                className="group relative block aspect-[16/10] overflow-hidden rounded-[14px] bg-slate-800"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeSlide.imageUrl || "/bg-hero.jpg"}
                  alt={activeSlide.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent p-4">
                  <p className="line-clamp-1 text-sm font-semibold text-white">
                    {activeSlide.title}
                  </p>
                </div>
              </Link>

              {hasMultipleSlides && (
                <div className="mt-3 flex items-center justify-between gap-3 px-1">
                  <div
                    role="tablist"
                    aria-label="เลือกสไลด์แนะนำ"
                    className="flex items-center gap-1.5"
                  >
                    {effectiveSlides.map((slide, index) => {
                      const isActive = index === safeIndex;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-label={`สไลด์ที่ ${index + 1}: ${slide.title}`}
                          onClick={() => setActiveIndex(index)}
                          className={`h-2 rounded-full transition-all duration-200 ${isActive
                              ? "w-7 bg-amber-400"
                              : "w-2 bg-white/35 hover:bg-white/60"
                            }`}
                        />
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="สไลด์ก่อนหน้า"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="สไลด์ถัดไป"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Live Stats Bar */}
        <dl className="mt-10 grid grid-cols-1 gap-3 rounded-[18px] border border-white/15 bg-white/10 p-4 backdrop-blur-md sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/15">
          <div className="flex items-center gap-3.5 sm:px-5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300">
              <BookOpen size={19} aria-hidden="true" />
            </span>
            <div>
              <dt className="text-xs font-medium text-slate-300">
                หลักสูตรเปิดสอน
              </dt>
              <dd className="text-xl font-bold text-white tabular-nums sm:text-2xl">
                {formatStat(stats.courseCount)}
                <span className="ml-1 text-xs font-normal text-slate-300">
                  หลักสูตร
                </span>
              </dd>
            </div>
          </div>

          <div className="flex items-center gap-3.5 sm:px-5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300">
              <Users size={19} aria-hidden="true" />
            </span>
            <div>
              <dt className="text-xs font-medium text-slate-300">
                ผู้ลงทะเบียนเรียน
              </dt>
              <dd className="text-xl font-bold text-white tabular-nums sm:text-2xl">
                {formatStat(stats.learnerCount)}
                <span className="ml-1 text-xs font-normal text-slate-300">
                  ครั้ง
                </span>
              </dd>
            </div>
          </div>

          <div className="flex items-center gap-3.5 sm:px-5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300">
              <Award size={19} aria-hidden="true" />
            </span>
            <div>
              <dt className="text-xs font-medium text-slate-300">
                เกียรติบัตรที่ออกแล้ว
              </dt>
              <dd className="text-xl font-bold text-white tabular-nums sm:text-2xl">
                {formatStat(stats.certificateCount)}
                <span className="ml-1 text-xs font-normal text-slate-300">
                  ฉบับ
                </span>
              </dd>
            </div>
          </div>
        </dl>
      </div>
    </section>
  );
}
