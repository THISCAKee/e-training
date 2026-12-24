import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mic, PlaySquare } from "lucide-react";
import PodcastLibrary from "@/components/PodcastLibrary";
import prisma from "@/lib/prisma";
import { getYouTubeStats } from "@/lib/podcasts/youtube-stats";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "MSU Library Talk | MSU SMARTLEARNING",
  description:
    "เวทีเสวนาและแลกเปลี่ยนเรียนรู้จากสำนักวิทยบริการ มหาวิทยาลัยมหาสารคาม",
};

export default async function LibraryTalkPage() {
  const records = await prisma.podcast.findMany({
    where: { isPublished: true, channel: "LIBRARY_TALK" },
    orderBy: [{ order: "asc" }, { id: "desc" }],
    select: {
      id: true,
      title: true,
      description: true,
      youtubeVideoId: true,
      category: true,
    },
  });

  const statsByVideoId = await getYouTubeStats(
    records.map((episode) => episode.youtubeVideoId),
  );
  const episodes = records.map((episode) => ({
    ...episode,
    id: String(episode.id),
    ...statsByVideoId[episode.youtubeVideoId],
  }));

  return (
    <div className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f]">
      {/* Subtle Top Gradient Wash */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#e9eff6] via-[#f3f4f7] to-[#f5f5f7]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-sky-300/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 right-1/5 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-6 pt-6 pb-5 sm:pt-8 sm:pb-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-medium text-[#1d1d1f] shadow-[0_2px_8px_rgba(0,0,0,0.05)] backdrop-blur-md transition-colors hover:bg-white sm:text-sm"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>กลับหน้าหลัก</span>
            </Link>

            {/* Channel Switcher Pill */}
            <nav
              aria-label="สลับช่องทางวิดีโอ"
              className="inline-flex items-center gap-1 rounded-full bg-[#e8e8ed]/90 p-1 backdrop-blur-md"
            >
              <Link
                href="/podcasts"
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium text-[#6e6e73] transition-colors hover:text-[#1d1d1f] sm:text-sm"
              >
                <PlaySquare size={14} aria-hidden="true" />
                <span>Void Podcast</span>
              </Link>
              <span
                aria-current="page"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#1d1d1f] shadow-xs sm:text-sm"
              >
                <Mic size={14} aria-hidden="true" />
                <span>MSU Library Talk</span>
              </span>
            </nav>
          </div>

          <header className="mt-5 max-w-2xl">
            <h1 className="text-xl font-semibold tracking-[-0.02em] text-[#1d1d1f] sm:text-2xl">
              MSU Library Talk
            </h1>
            <p className="mt-1 text-sm text-[#6e6e73]">
              เปิดมุมมอง เติมความรู้ จุดประกายแรงบันดาลใจ
            </p>
          </header>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 pb-20 pt-2">
        <PodcastLibrary episodes={episodes} channelName="MSU Library Talk" />
      </div>
    </div>
  );
}
