import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Headphones, Mic } from "lucide-react";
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
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-7xl px-6 py-10 sm:py-14">
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 rounded text-sm text-gray-500 hover:text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f77f00]"
        >
          <ArrowLeft size={16} aria-hidden="true" /> กลับหน้าหลัก
        </Link>

        <header className="mb-10 max-w-2xl">
          <p className="mb-4 text-xs font-semibold tracking-[0.24em] text-accent-text">
            MSU LIBRARY TALK
          </p>
          <h1 className="mb-3 text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
            MSU Library Talk
          </h1>
          <p className="text-base leading-relaxed text-gray-500">
            เวทีเสวนา แลกเปลี่ยนมุมมอง และองค์ความรู้จากสำนักวิทยบริการ
            มหาวิทยาลัยมหาสารคาม
          </p>
        </header>

        {episodes.length > 0 ? (
          <PodcastLibrary episodes={episodes} />
        ) : (
          <div className="rounded-[24px] border border-slate-200/80 bg-slate-50 p-10 text-center sm:p-14">
            <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
              <Mic size={22} aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-xl font-semibold text-slate-900">
              ยังไม่มีวิดีโอ MSU Library Talk ในขณะนี้
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
              เนื้อหาและรายการเสวนาย้อนหลังจะพร้อมให้รับชมเร็ว ๆ นี้
              ระหว่างนี้สามารถรับฟัง Podcast อื่น ๆ ได้เลย
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/podcasts"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
              >
                <Headphones size={16} aria-hidden="true" />
                <span>ไปที่หน้า Podcast</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
