"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Mic,
  MonitorPlay,
  PlayCircle,
  PlaySquare,
} from "lucide-react";
import type { PodcastHighlightItem } from "./PodcastHighlights";

type MediaShowcaseProps = {
  libraryTalks: PodcastHighlightItem[];
  libraryTalkCount: number;
  podcasts: PodcastHighlightItem[];
  podcastCount: number;
};

type MediaTab = "LIBRARY_TALK" | "PODCAST";

export default function MediaShowcase({
  libraryTalks,
  libraryTalkCount,
  podcasts,
  podcastCount,
}: MediaShowcaseProps) {
  const defaultTab: MediaTab =
    libraryTalks.length > 0 || podcasts.length === 0
      ? "LIBRARY_TALK"
      : "PODCAST";
  const [activeTab, setActiveTab] = useState<MediaTab>(defaultTab);

  const isLibraryTalk = activeTab === "LIBRARY_TALK";
  const activeItems = isLibraryTalk ? libraryTalks : podcasts;
  const targetHref = isLibraryTalk ? "/library-talk" : "/podcasts";
  const activeLabel = isLibraryTalk ? "MSU Library Talk" : "Void Podcast";

  return (
    <section
      id="media-showcase"
      aria-labelledby="media-showcase-heading"
      className="scroll-mt-24 bg-[#f5f5f7] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id="media-showcase-heading"
              className="text-lg font-semibold tracking-[-0.015em] text-[#1d1d1f] sm:text-xl"
            >
              MSU Library Talk &amp; Void Podcast{" "}
              <span className="font-normal text-[#6e6e73]">
                · รับชมตอนล่าสุด
              </span>
            </h2>
          </div>

          {/* Apple-Style Segmented Control */}
          <div
            role="tablist"
            aria-label="เลือกช่องทางวิดีโอ"
            className="inline-flex w-full rounded-full bg-[#e8e8ed] p-1 sm:w-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isLibraryTalk}
              onClick={() => setActiveTab("LIBRARY_TALK")}
              className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all sm:flex-none sm:text-sm ${
                isLibraryTalk
                  ? "bg-white text-[#1d1d1f] shadow-xs"
                  : "text-[#6e6e73] hover:text-[#1d1d1f]"
              }`}
            >
              <Mic size={14} aria-hidden="true" />
              <span>MSU Library Talk</span>
              {libraryTalkCount > 0 && (
                <span className="text-xs text-[#6e6e73] tabular-nums">
                  {libraryTalkCount}
                </span>
              )}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={!isLibraryTalk}
              onClick={() => setActiveTab("PODCAST")}
              className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all sm:flex-none sm:text-sm ${
                !isLibraryTalk
                  ? "bg-white text-[#1d1d1f] shadow-xs"
                  : "text-[#6e6e73] hover:text-[#1d1d1f]"
              }`}
            >
              <PlaySquare size={14} aria-hidden="true" />
              <span>Void Podcast</span>
              {podcastCount > 0 && (
                <span className="text-xs text-[#6e6e73] tabular-nums">
                  {podcastCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Video Cards */}
        {activeItems.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {activeItems.map((item) => (
              <Link
                key={item.id}
                href={targetHref}
                className="group flex flex-col overflow-hidden rounded-[20px] bg-white shadow-[2px_4px_12px_rgba(0,0,0,0.06)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.015] hover:shadow-[4px_12px_28px_rgba(0,0,0,0.1)]"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-[#1d1d1f]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://i.ytimg.com/vi/${item.youtubeVideoId}/hqdefault.jpg`}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center bg-black/20 text-white transition-colors group-hover:bg-black/35"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-[#1d1d1f] shadow-md backdrop-blur-sm transition-transform group-hover:scale-105">
                      <PlayCircle size={24} strokeWidth={1.9} />
                    </span>
                  </span>
                  <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#1d1d1f] backdrop-blur-md">
                    {item.category || activeLabel}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="line-clamp-2 text-base font-semibold leading-snug tracking-[-0.01em] text-[#1d1d1f]">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-[#6e6e73]">
                    {item.description}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#0066cc]">
                    <span className="group-hover:underline">รับชม {activeLabel}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[20px] bg-white p-8 shadow-[2px_4px_12px_rgba(0,0,0,0.05)] sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#f5f5f7] text-[#1d1d1f]">
                {isLibraryTalk ? (
                  <Mic size={22} aria-hidden="true" />
                ) : (
                  <PlaySquare size={22} aria-hidden="true" />
                )}
              </span>
              <div>
                <h3 className="text-base font-semibold text-[#1d1d1f]">
                  ติดตามตอนใหม่ของ {activeLabel}
                </h3>
                <p className="mt-0.5 text-sm text-[#6e6e73]">
                  รายการวิดีโอใหม่กำลังเตรียมเผยแพร่ สามารถเข้าไปดูคลังทั้งหมดได้ทันที
                </p>
              </div>
            </div>
            <Link
              href={targetHref}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1d1d1f] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-black"
            >
              <span>ไปที่หน้า {activeLabel}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <Link
            href={targetHref}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0066cc] hover:underline"
          >
            <span>ดู {activeLabel} ทั้งหมด</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        {/* MSU E-Learning Apple-Style Feature Card */}
        <div className="mt-10 rounded-[22px] bg-white p-7 shadow-[2px_4px_16px_rgba(0,0,0,0.06)] sm:p-9">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#f5f5f7] text-[#1d1d1f]">
                <MonitorPlay size={24} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.14em] text-[#6e6e73] uppercase">
                  MSU E-LEARNING
                </p>
                <h3 className="mt-1 text-xl font-semibold tracking-[-0.015em] text-[#1d1d1f] sm:text-2xl">
                  ระบบการเรียนออนไลน์กลาง มหาวิทยาลัยมหาสารคาม
                </h3>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#6e6e73]">
                  เชื่อมต่อเข้าสู่รายวิชาออนไลน์ เอกสารประกอบการสอน และระบบจัดการเรียนการสอนของมหาวิทยาลัยมหาสารคามได้โดยตรง
                </p>
              </div>
            </div>

            <a
              href="http://202.28.34.38/elearning/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#0066cc] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0055b3]"
            >
              <span>เข้าสู่ระบบ E-Learning</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
