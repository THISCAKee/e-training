import Link from "next/link";
import { ArrowRight, Headphones, PlayCircle } from "lucide-react";

export type PodcastHighlightItem = {
  id: number;
  title: string;
  description: string;
  youtubeVideoId: string;
  category?: string | null;
};

type PodcastHighlightsProps = {
  podcasts: PodcastHighlightItem[];
};

export default function PodcastHighlights({
  podcasts,
}: PodcastHighlightsProps) {
  return (
    <section
      aria-labelledby="podcast-highlights-heading"
      className="border-t border-slate-200/80 bg-slate-50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="podcast-highlights-heading"
              className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            >
              Podcast
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              รับฟังมุมมองและเทคนิคการใช้ AI จากผู้เชี่ยวชาญ ฟังเพลินและนำไปต่อยอดได้จริง
            </p>
          </div>

          <Link
            href="/podcasts"
            className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-slate-900 transition-colors hover:text-amber-700 sm:self-auto"
          >
            <span>ดู Podcast ทั้งหมด</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        {podcasts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {podcasts.map((podcast) => (
              <Link
                key={podcast.id}
                href="/podcasts"
                className="group flex flex-col overflow-hidden rounded-[18px] border border-slate-200/80 bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-400/70 hover:shadow-md"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://i.ytimg.com/vi/${podcast.youtubeVideoId}/hqdefault.jpg`}
                    alt={podcast.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center bg-slate-950/30 text-white transition-colors group-hover:bg-slate-950/45"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-md transition-transform group-hover:scale-105 group-hover:bg-amber-500 group-hover:text-white">
                      <PlayCircle size={24} strokeWidth={2} />
                    </span>
                  </span>
                  {podcast.category && (
                    <span className="absolute top-3 left-3 rounded-full bg-slate-900/80 px-3 py-1 text-xs font-medium text-amber-300 backdrop-blur-sm">
                      {podcast.category}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="line-clamp-2 text-base font-semibold leading-snug text-slate-900 transition-colors group-hover:text-amber-700">
                    {podcast.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {podcast.description}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700">
                    <Headphones size={14} aria-hidden="true" />
                    <span>รับชมและรับฟัง</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-start justify-between gap-4 rounded-[20px] border border-slate-200 bg-white p-8 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
                <Headphones size={22} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  ติดตามตอนใหม่ของ MSU AI Podcast
                </h3>
                <p className="mt-0.5 text-sm text-slate-600">
                  รวมสาระและกรณีศึกษาด้าน AI สำหรับนิสิตและบุคลากร
                </p>
              </div>
            </div>
            <Link
              href="/podcasts"
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
            >
              <span>ไปที่คลัง Podcast</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
