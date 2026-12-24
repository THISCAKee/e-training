"use client";
/* eslint-disable @next/next/no-img-element -- YouTube thumbnails are remote and already sized by YouTube. */

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  ListVideo,
  Maximize2,
  Minimize2,
  Play,
  Podcast,
  Search,
  ThumbsUp,
  X,
} from "lucide-react";
import type { PodcastEpisode } from "@/data/podcasts";

const PAGE_SIZE = 12;
const ALL = "__all__";
const UNCATEGORIZED = "__none__";

function formatCount(count?: string | null) {
  if (count == null || !/^\d+$/.test(count)) return "—";
  try {
    return BigInt(count).toLocaleString("th-TH");
  } catch {
    return "—";
  }
}

const watchUrl = (videoId: string) =>
  `https://www.youtube.com/watch?v=${videoId}`;
const embedUrl = (videoId: string) =>
  `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
const thumbnail = (videoId: string, size: "hqdefault" | "mqdefault") =>
  `https://i.ytimg.com/vi/${videoId}/${size}.jpg`;

function VideoStats({ episode }: { episode: PodcastEpisode }) {
  return (
    <div
      className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-xs text-[#6e6e73]"
      aria-label={`สถิติของ ${episode.title}`}
    >
      <span
        className="inline-flex items-center gap-1 tabular-nums"
        aria-label={`ยอดดู ${formatCount(episode.viewCount)}`}
      >
        <Eye size={13} aria-hidden="true" /> {formatCount(episode.viewCount)}
      </span>
      <span
        className="inline-flex items-center gap-1 tabular-nums"
        aria-label={`ยอดถูกใจ ${formatCount(episode.likeCount)}`}
      >
        <ThumbsUp size={12} aria-hidden="true" />{" "}
        {formatCount(episode.likeCount)}
      </span>
    </div>
  );
}

type PodcastLibraryProps = {
  episodes: PodcastEpisode[];
  channelName?: string;
};

export default function PodcastLibrary({
  episodes,
  channelName = "Podcast",
}: PodcastLibraryProps) {
  const [category, setCategory] = useState(ALL);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(episodes[0]?.id);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [expandedDesc, setExpandedDesc] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const playerRef = useRef<HTMLDivElement>(null);
  const modalBoxRef = useRef<HTMLDivElement>(null);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const episode of episodes) {
      const key = episode.category || UNCATEGORIZED;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    const named = [...counts.keys()]
      .filter((key) => key !== UNCATEGORIZED)
      .sort((a, b) => a.localeCompare(b, "th"));
    if (named.length && counts.has(UNCATEGORIZED)) named.push(UNCATEGORIZED);
    return named.map((key) => ({
      key,
      label: key === UNCATEGORIZED ? "อื่น ๆ" : key,
      count: counts.get(key)!,
    }));
  }, [episodes]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase("th");
    return episodes.filter((episode) => {
      if (category !== ALL && (episode.category || UNCATEGORIZED) !== category) {
        return false;
      }
      return (
        !needle ||
        `${episode.title} ${episode.description}`
          .toLocaleLowerCase("th")
          .includes(needle)
      );
    });
  }, [episodes, category, query]);

  const selectedIndex = Math.max(
    0,
    filtered.findIndex((episode) => episode.id === selectedId),
  );
  const selected = filtered[selectedIndex] ?? null;
  const playingEpisode = useMemo(
    () => (playingId ? filtered.find((e) => e.id === playingId) ?? null : null),
    [filtered, playingId],
  );

  function closeModal() {
    if (typeof document !== "undefined" && document.fullscreenElement) {
      void document.exitFullscreen().catch(() => { });
    }
    setIsFullscreen(false);
    setPlayingId(null);
  }

  async function toggleFullscreen() {
    const container = modalBoxRef.current;
    if (!container) return;

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
        setIsFullscreen(false);
      } else if (container.requestFullscreen) {
        await container.requestFullscreen();
        setIsFullscreen(true);
      } else {
        setIsFullscreen((prev) => !prev);
      }
    } catch {
      setIsFullscreen((prev) => !prev);
    }
  }

  useEffect(() => {
    if (!playingEpisode) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsFullscreen(false);
        setPlayingId(null);
      }
    };

    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, [playingEpisode]);

  function changeCategory(next: string) {
    setCategory(next);
    setPlayingId(null);
    setExpandedDesc(false);
    setVisibleCount(PAGE_SIZE);
  }

  function selectEpisode(id: string, openPlayer = false) {
    setSelectedId(id);
    setExpandedDesc(false);
    if (openPlayer) {
      setPlayingId(id);
    } else if (typeof window !== "undefined" && window.innerWidth < 1024) {
      playerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function stepEpisode(direction: -1 | 1) {
    if (filtered.length <= 1) return;
    const nextIndex =
      (selectedIndex + direction + filtered.length) % filtered.length;
    const nextId = filtered[nextIndex].id;
    setSelectedId(nextId);
    setExpandedDesc(false);
    if (playingId) setPlayingId(nextId);
  }

  if (!episodes.length) {
    return (
      <div className="rounded-[24px] bg-white px-6 py-20 text-center shadow-[2px_4px_16px_rgba(0,0,0,0.06)]">
        <span className="mx-auto mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f5f5f7] text-[#1d1d1f]">
          <Podcast size={28} strokeWidth={1.6} aria-hidden="true" />
        </span>
        <h2 className="mb-2 text-xl font-semibold text-[#1d1d1f]">
          ยังไม่มีตอน {channelName} ในขณะนี้
        </h2>
        <p className="text-sm text-[#6e6e73]">
          พบกับเรื่องราว ความรู้ และแรงบันดาลใจในตอนใหม่เร็ว ๆ นี้
        </p>
      </div>
    );
  }

  const chipClass = (active: boolean) =>
    `inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full px-4 text-xs font-medium transition-all sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066cc] ${active
      ? "bg-[#1d1d1f] text-white shadow-xs"
      : "bg-white text-[#1d1d1f] shadow-[0_1px_4px_rgba(0,0,0,0.06)] hover:bg-[#e8e8ed]"
    }`;

  return (
    <div className="space-y-6">
      {/* Compact Toolbar: Category Pills + Search */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {categories.length > 0 ? (
          <div
            role="group"
            aria-label="หมวดหมู่ Podcast"
            className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
          >
            <button
              type="button"
              aria-pressed={category === ALL}
              onClick={() => changeCategory(ALL)}
              className={chipClass(category === ALL)}
            >
              ทั้งหมด <span className="text-xs opacity-70">{episodes.length}</span>
            </button>
            {categories.map(({ key, label, count }) => (
              <button
                key={key}
                type="button"
                aria-pressed={category === key}
                onClick={() => changeCategory(key)}
                className={chipClass(category === key)}
              >
                {label} <span className="text-xs opacity-70">{count}</span>
              </button>
            ))}
          </div>
        ) : (
          <span />
        )}


      </div>

      {/* Main Watch-Theater + Side Queue Workspace */}
      {selected ? (
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left 8 Cols: Full-Width 16:9 Stage Poster + Now Playing Details */}
          <div ref={playerRef} className="space-y-5 lg:col-span-8">
            <section
              aria-roledescription="carousel"
              aria-label={`วิดีโอ ${channelName}`}
              className="overflow-hidden rounded-[24px] bg-[#0d1117] shadow-[0_14px_38px_rgba(0,0,0,0.14)]"
            >
              <div className="relative aspect-video w-full">
                <button
                  type="button"
                  onClick={() => setPlayingId(selected.id)}
                  aria-label={`รับชม ${selected.title}`}
                  className="group relative block h-full w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0066cc]"
                >
                  <img
                    src={thumbnail(selected.youtubeVideoId, "hqdefault")}
                    alt={selected.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <span className="flex h-18 w-18 items-center justify-center rounded-full bg-white/92 text-[#1d1d1f] shadow-[0_12px_32px_rgba(0,0,0,0.35)] backdrop-blur-md transition-transform duration-200 group-hover:scale-108">
                      <Play size={28} className="ml-1 fill-current" />
                    </span>
                  </span>
                  <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                    กดเพื่อเล่นวิดีโอขนาดใหญ่กลางจอ
                  </span>
                </button>
              </div>
            </section>

            {/* Now Playing Info Card */}
            <article className="rounded-[22px] bg-white p-6 shadow-[2px_4px_14px_rgba(0,0,0,0.06)] sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-[#f5f5f7] px-3 py-1 text-xs font-semibold text-[#1d1d1f]">
                    {selected.category || channelName}
                  </span>
                  <span className="text-xs font-medium text-[#6e6e73] tabular-nums">
                    ตอนที่ {selectedIndex + 1} จาก {filtered.length}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  {filtered.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => stepEpisode(-1)}
                        aria-label="ตอนก่อนหน้า"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#f5f5f7] text-[#1d1d1f] transition-colors hover:bg-[#e8e8ed]"
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => stepEpisode(1)}
                        aria-label="ตอนถัดไป"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#f5f5f7] text-[#1d1d1f] transition-colors hover:bg-[#e8e8ed]"
                      >
                        <ChevronRight size={16} />
                      </button>
                    </>
                  )}
                </div>
              </div>

              <h2 className="mt-3 text-xl font-semibold leading-snug tracking-[-0.02em] text-[#1d1d1f] sm:text-2xl">
                {selected.title}
              </h2>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] pb-4">
                <VideoStats episode={selected} />

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPlayingId(selected.id)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#1d1d1f] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-black"
                  >
                    <Play size={12} className="fill-current" aria-hidden="true" />
                    <span>เล่นวิดีโอ</span>
                  </button>
                  <a
                    href={watchUrl(selected.youtubeVideoId)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f7] px-3.5 py-1.5 text-xs font-medium text-[#1d1d1f] transition-colors hover:bg-[#e8e8ed]"
                  >
                    <span>เปิดบน YouTube</span>
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                </div>
              </div>

              {selected.description && (
                <div className="mt-4">
                  <p
                    className={`whitespace-pre-line text-sm leading-relaxed text-[#6e6e73] ${expandedDesc ? "" : "line-clamp-3"
                      }`}
                  >
                    {selected.description}
                  </p>
                  {selected.description.length > 160 && (
                    <button
                      type="button"
                      onClick={() => setExpandedDesc((prev) => !prev)}
                      className="mt-2 text-xs font-semibold text-[#0066cc] hover:underline"
                    >
                      {expandedDesc ? "ย่อรายละเอียด" : "อ่านเพิ่มเติม"}
                    </button>
                  )}
                </div>
              )}
            </article>
          </div>

          {/* Right 4 Cols: Sticky Up-Next Playlist Sidebar */}
          <aside
            aria-labelledby="podcast-episodes"
            className="overflow-hidden rounded-[22px] bg-white shadow-[2px_4px_14px_rgba(0,0,0,0.06)] lg:sticky lg:top-24 lg:col-span-4"
          >
            <div className="flex items-center justify-between border-b border-black/[0.06] px-5 py-4">
              <div className="flex items-center gap-2">
                <ListVideo size={17} className="text-[#1d1d1f]" aria-hidden="true" />
                <h2
                  id="podcast-episodes"
                  className="text-sm font-semibold text-[#1d1d1f]"
                >
                  รายการตอนทั้งหมด
                </h2>
              </div>
              <span className="rounded-full bg-[#f5f5f7] px-2.5 py-0.5 text-xs font-semibold text-[#6e6e73] tabular-nums">
                {filtered.length} ตอน
              </span>
            </div>

            <ol className="divide-y divide-black/[0.04] lg:max-h-[640px] lg:overflow-y-auto">
              {filtered.slice(0, visibleCount).map((episode, index) => {
                const isSelected = episode.id === selected.id;
                return (
                  <li key={episode.id}>
                    <button
                      type="button"
                      onClick={() => selectEpisode(episode.id, false)}
                      aria-pressed={isSelected}
                      className={`group flex w-full items-start gap-3 px-4 py-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0066cc] ${isSelected
                          ? "bg-[#f5f5f7]"
                          : "bg-white hover:bg-[#fafafa]"
                        }`}
                    >
                      <span className="relative aspect-video w-28 shrink-0 overflow-hidden rounded-xl bg-[#1d1d1f]">
                        <img
                          src={thumbnail(episode.youtubeVideoId, "mqdefault")}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        {isSelected ? (
                          <span className="absolute inset-0 flex items-center justify-center bg-black/45 text-[10px] font-semibold text-white">
                            กำลังเลือก
                          </span>
                        ) : (
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity group-hover:opacity-100"
                          >
                            <Play size={16} className="fill-white text-white" />
                          </span>
                        )}
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-1.5 text-[11px] font-medium text-[#6e6e73]">
                          <span className="tabular-nums">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          {episode.category && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="truncate text-[#0066cc]">
                                {episode.category}
                              </span>
                            </>
                          )}
                        </span>
                        <span
                          className={`mt-1 line-clamp-2 block break-words text-sm leading-snug ${isSelected
                              ? "font-semibold text-[#1d1d1f]"
                              : "font-medium text-[#1d1d1f] group-hover:text-[#0066cc]"
                            }`}
                        >
                          {episode.title}
                        </span>
                        <span className="mt-1.5 block">
                          <VideoStats episode={episode} />
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>

            {visibleCount < filtered.length && (
              <div className="border-t border-black/[0.06] p-3 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                  className="inline-flex min-h-10 w-full items-center justify-center rounded-full bg-[#f5f5f7] px-4 text-xs font-semibold text-[#1d1d1f] transition-colors hover:bg-[#1d1d1f] hover:text-white"
                >
                  แสดงเพิ่มอีก{" "}
                  {Math.min(PAGE_SIZE, filtered.length - visibleCount)} ตอน
                </button>
              </div>
            )}
          </aside>
        </div>
      ) : (
        <div
          role="status"
          className="rounded-[24px] bg-white px-6 py-16 text-center text-[#6e6e73] shadow-[2px_4px_12px_rgba(0,0,0,0.05)]"
        >
          ไม่พบตอนที่ตรงกับการค้นหา
        </div>
      )}

      {/* Centered Cinema Lightbox Modal with Fullscreen & Close Buttons */}
      {playingEpisode && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`กำลังเล่น ${playingEpisode.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-3 backdrop-blur-md sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <div
            ref={modalBoxRef}
            className={`flex flex-col overflow-hidden bg-[#0d1117] text-white shadow-[0_24px_80px_rgba(0,0,0,0.65)] ring-1 ring-white/15 transition-all duration-200 ${isFullscreen
                ? "h-full w-full max-w-none rounded-none"
                : "w-full max-w-5xl rounded-[24px]"
              }`}
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#11161f]/95 px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-wide text-amber-300">
                  {playingEpisode.category || channelName}
                </p>
                <h3 className="truncate text-sm font-semibold text-white sm:text-base">
                  {playingEpisode.title}
                </h3>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => void toggleFullscreen()}
                  aria-label={isFullscreen ? "ย่อขนาดหน้าจอ" : "ขยายเต็มจอ"}
                  title={isFullscreen ? "ย่อขนาดหน้าจอ" : "ขยายเต็มจอ"}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 text-xs font-medium text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                >
                  {isFullscreen ? (
                    <>
                      <Minimize2 size={15} aria-hidden="true" />
                      <span className="hidden sm:inline">ย่อจอ</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 size={15} aria-hidden="true" />
                      <span className="hidden sm:inline">ขยายเต็มจอ</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="ปิดวิดีโอ"
                  title="ปิดวิดีโอ (Esc)"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-red-500/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                >
                  <X size={17} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Video Frame */}
            <div
              className={`relative w-full bg-black ${isFullscreen ? "flex-1" : "aspect-video"
                }`}
            >
              <iframe
                key={playingEpisode.youtubeVideoId}
                src={embedUrl(playingEpisode.youtubeVideoId)}
                title={playingEpisode.title}
                className="h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>

            {/* Modal Bottom Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#11161f]/95 px-4 py-3 text-xs text-slate-300 sm:px-6">
              <div className="flex items-center gap-2">
                {filtered.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => stepEpisode(-1)}
                      className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 font-medium text-white transition-colors hover:bg-white/20"
                    >
                      <ChevronLeft size={14} aria-hidden="true" />
                      <span>ตอนก่อนหน้า</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => stepEpisode(1)}
                      className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 font-medium text-white transition-colors hover:bg-white/20"
                    >
                      <span>ตอนถัดไป</span>
                      <ChevronRight size={14} aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              <a
                href={watchUrl(playingEpisode.youtubeVideoId)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 font-medium text-white transition-colors hover:bg-white/20"
              >
                <span>เปิดบน YouTube</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
