"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Megaphone,
  Mic,
  MonitorPlay,
  PlaySquare,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import type { HeroSlideItem } from "@/components/HeroCarousel";

type PortalTopBarProps = {
  slides?: HeroSlideItem[];
};

type DockItem = {
  key: string;
  label: string;
  href: string;
  icon: LucideIcon;
  external?: boolean;
  anchor?: boolean;
};

const DOCK_ITEMS: DockItem[] = [
  {
    key: "ai-training",
    label: "AI-Training",
    href: "#featured-courses",
    icon: GraduationCap,
    anchor: true,
  },
  {
    key: "library-talk",
    label: "MSU Library Talk",
    href: "/library-talk",
    icon: Mic,
  },
  {
    key: "void-podcast",
    label: "Void Podcast",
    href: "/podcasts",
    icon: PlaySquare,
  },
  {
    key: "e-learning",
    label: "E-Learning",
    href: "http://202.28.34.38/elearning/",
    icon: MonitorPlay,
    external: true,
  },
];

export default function PortalTopBar({ slides = [] }: PortalTopBarProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const safeIndex = slideIndex < slides.length ? slideIndex : 0;
  const activeSlide = slides[safeIndex] ?? null;

  return (
    <div className="relative mx-auto max-w-7xl px-6 pt-12 pb-8 sm:pt-16 sm:pb-10">
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        {/* Glassy Institutional Pill */}
        <div className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/75 px-4 py-1.5 text-xs font-medium text-[#1d1d1f] shadow-[0_2px_10px_rgba(0,0,0,0.04)] backdrop-blur-xl">
          <Sparkles size={13} className="text-amber-500" aria-hidden="true" />
          <span>สำนักวิทยบริการ มหาวิทยาลัยมหาสารคาม</span>
        </div>

        {/* Modern Apple-Grade Gradient Display Wordmark */}
        <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-[-0.035em] text-[#1d1d1f] sm:text-6xl">
          <span>MSU </span>
          <span className="bg-gradient-to-r from-[#003049] via-[#0066cc] to-[#d97706] bg-clip-text text-transparent">
            SMARTLEARNING
          </span>
        </h1>

        <p className="mt-4 max-w-none text-base font-medium leading-relaxed tracking-[-0.02em] text-[#6e6e73] sm:text-xl lg:whitespace-nowrap">
          ยกระดับการเรียนรู้ยุคดิจิทัล ครบทั้งคอร์ส AI-Training เสวนา และพอดแคสต์ในที่เดียว
        </p>

        {/* Sleek Glassy Quick-Jump Capsule Dock with Spring Hover Pill */}
        <nav
          aria-label="ทางลัดช่องทางการเรียนรู้"
          onMouseLeave={() => setHoveredKey(null)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setHoveredKey(null);
            }
          }}
          className="mt-7 inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-white/90 bg-white/75 p-1.5 shadow-[0_6px_24px_rgba(0,0,0,0.06)] backdrop-blur-xl"
        >
          {DOCK_ITEMS.map((item) => {
            const Icon = item.icon;
            const isHovered = hoveredKey === item.key;
            const itemClass = `relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200 sm:text-sm ${isHovered ? "text-white" : "text-[#1d1d1f]"
              }`;

            const content = (
              <>
                <AnimatePresence>
                  {isHovered && (
                    <motion.span
                      layoutId="portal-dock-active-pill"
                      aria-hidden="true"
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.01 }
                          : { type: "spring", stiffness: 420, damping: 32 }
                      }
                      className="absolute inset-0 -z-0 rounded-full bg-[#1d1d1f] shadow-sm"
                    />
                  )}
                </AnimatePresence>
                <Icon
                  size={15}
                  aria-hidden="true"
                  className={`relative z-10 transition-colors duration-200 ${isHovered ? "text-amber-300" : "text-[#6e6e73]"
                    }`}
                />
                <span className="relative z-10">{item.label}</span>
              </>
            );

            if (item.external) {
              return (
                <a
                  key={item.key}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setHoveredKey(item.key)}
                  onFocus={() => setHoveredKey(item.key)}
                  className={itemClass}
                >
                  {content}
                </a>
              );
            }

            if (item.anchor) {
              return (
                <a
                  key={item.key}
                  href={item.href}
                  onMouseEnter={() => setHoveredKey(item.key)}
                  onFocus={() => setHoveredKey(item.key)}
                  className={itemClass}
                >
                  {content}
                </a>
              );
            }

            return (
              <Link
                key={item.key}
                href={item.href}
                onMouseEnter={() => setHoveredKey(item.key)}
                onFocus={() => setHoveredKey(item.key)}
                className={itemClass}
              >
                {content}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Slim Glassy Announcement Bar (only shown when active HeroSlides exist) */}
      {activeSlide && (
        <div className="mx-auto mt-8 flex max-w-4xl flex-col justify-between gap-3 rounded-[18px] border border-white/85 bg-white/75 px-5 py-3.5 shadow-[2px_4px_12px_rgba(0,0,0,0.05)] backdrop-blur-xl sm:flex-row sm:items-center">
          <div className="flex min-w-0 items-center gap-3">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1d1d1f] text-amber-400">
              <Megaphone size={14} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[#1d1d1f]">
                {activeSlide.title}
              </p>
              {activeSlide.subtitle && (
                <p className="truncate text-xs text-[#6e6e73]">
                  {activeSlide.subtitle}
                </p>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 self-end sm:self-auto">
            <Link
              href={activeSlide.linkUrl || "/courses"}
              className="inline-flex items-center gap-1 rounded-full bg-[#1d1d1f] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-black"
            >
              <span>ดูรายละเอียด</span>
              <ArrowRight size={13} aria-hidden="true" />
            </Link>

            {slides.length > 1 && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() =>
                    setSlideIndex(
                      (prev) => (prev - 1 + slides.length) % slides.length,
                    )
                  }
                  aria-label="ประกาศก่อนหน้า"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#1d1d1f] shadow-2xs hover:bg-[#f5f5f7]"
                >
                  <ChevronLeft size={14} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSlideIndex((prev) => (prev + 1) % slides.length)
                  }
                  aria-label="ประกาศถัดไป"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#1d1d1f] shadow-2xs hover:bg-[#f5f5f7]"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
