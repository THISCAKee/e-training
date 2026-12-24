import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Mic,
  MonitorPlay,
  PlaySquare,
} from "lucide-react";

type HomeModesProps = {
  courseCount?: number;
  podcastCount?: number;
  libraryTalkCount?: number;
  libraryTalkUrl?: string;
};

const QUICK_CATEGORIES = [
  { label: "AI For Creative", href: "/category/AI For Creative" },
  { label: "AI For Life", href: "/category/AI For Life" },
  { label: "AI For Research", href: "/category/AI For Research" },
];

const appleGlassyCardClass =
  "group relative flex min-h-[270px] flex-col justify-between overflow-hidden rounded-[22px] border border-white/90 bg-white/78 p-7 shadow-[2px_4px_16px_rgba(0,0,0,0.06)] backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.015] hover:bg-white/92 hover:shadow-[4px_14px_32px_rgba(0,0,0,0.1)] sm:p-8";

const appleIconShellClass =
  "inline-flex h-14 w-14 items-center justify-center rounded-[16px] bg-gradient-to-br from-[#f5f5f7] to-[#e8edf5] text-[#1d1d1f] shadow-inner ring-1 ring-black/5 transition-transform duration-300 group-hover:scale-105";

export default function HomeModes({
  courseCount = 0,
  podcastCount = 0,
  libraryTalkCount = 0,
  libraryTalkUrl,
}: HomeModesProps) {
  return (
    <section
      aria-labelledby="quick-modes-heading"
      className="relative pb-14 pt-2 sm:pb-20"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* 4 Large Apple-Style Glassy Feature Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Pillar 1: คอร์ส AI-Training */}
          <div className={appleGlassyCardClass}>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -bottom-12 h-44 w-44 rounded-full bg-gradient-to-br from-amber-300/20 to-sky-300/20 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
            />
            <div className="relative">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#6e6e73] uppercase">
                    AI-TRAINING
                  </p>
                  <h3 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#1d1d1f] sm:text-[1.7rem]">
                    คอร์ส AI-Training
                  </h3>
                </div>
                <span className={appleIconShellClass}>
                  <GraduationCap size={26} strokeWidth={1.75} aria-hidden="true" />
                </span>
              </div>

              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#6e6e73] sm:text-[15px]">
                ฝึกทักษะ AI ผ่านบทเรียนวิดีโอและแบบทดสอบ พร้อมรับเกียรติบัตร
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {QUICK_CATEGORIES.map((category) => (
                  <Link
                    key={category.label}
                    href={category.href}
                    className="rounded-full bg-[#f5f5f7] px-3 py-1 text-xs font-medium text-[#1d1d1f] transition-colors hover:bg-[#1d1d1f] hover:text-white"
                  >
                    {category.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="relative mt-7 flex items-center justify-between pt-2">
              <Link
                href="/courses"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0066cc] transition-colors hover:underline"
              >
                <span>เข้าสู่คอร์ส AI-Training</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              {courseCount > 0 && (
                <span className="text-xs font-medium text-[#6e6e73] tabular-nums">
                  {courseCount.toLocaleString("th-TH")} คอร์ส
                </span>
              )}
            </div>
          </div>

          {/* Pillar 2: MSU Library Talk */}
          {libraryTalkUrl ? (
            <a
              href={libraryTalkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={appleGlassyCardClass}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -bottom-12 h-44 w-44 rounded-full bg-gradient-to-br from-amber-300/20 to-sky-300/20 blur-2xl"
              />
              <div className="relative">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-[#6e6e73] uppercase">
                      LIBRARY TALK
                    </p>
                    <h3 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#1d1d1f] sm:text-[1.7rem]">
                      MSU Library Talk
                    </h3>
                  </div>
                  <span className={appleIconShellClass}>
                    <Mic size={25} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                </div>

                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#6e6e73] sm:text-[15px]">
                  เวทีเสวนาและแลกเปลี่ยนเรียนรู้จากสำนักวิทยบริการ มหาวิทยาลัยมหาสารคาม
                </p>
              </div>

              <div className="relative mt-7 flex items-center justify-between pt-2">
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0066cc] group-hover:underline">
                  <span>รับชม Library Talk</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </span>
                {libraryTalkCount > 0 && (
                  <span className="text-xs font-medium text-[#6e6e73] tabular-nums">
                    {libraryTalkCount} ตอน
                  </span>
                )}
              </div>
            </a>
          ) : (
            <Link href="/library-talk" className={appleGlassyCardClass}>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -bottom-12 h-44 w-44 rounded-full bg-gradient-to-br from-amber-300/20 to-sky-300/20 blur-2xl"
              />
              <div className="relative">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-[#6e6e73] uppercase">
                      LIBRARY TALK
                    </p>
                    <h3 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#1d1d1f] sm:text-[1.7rem]">
                      MSU Library Talk
                    </h3>
                  </div>
                  <span className={appleIconShellClass}>
                    <Mic size={25} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                </div>

                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#6e6e73] sm:text-[15px]">
                  เวทีเสวนาและแลกเปลี่ยนเรียนรู้จากสำนักวิทยบริการ มหาวิทยาลัยมหาสารคาม
                </p>
              </div>

              <div className="relative mt-7 flex items-center justify-between pt-2">
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0066cc] group-hover:underline">
                  <span>รับชม Library Talk</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </span>
                {libraryTalkCount > 0 && (
                  <span className="text-xs font-medium text-[#6e6e73] tabular-nums">
                    {libraryTalkCount} ตอน
                  </span>
                )}
              </div>
            </Link>
          )}

          {/* Pillar 3: Void Podcast */}
          <Link href="/podcasts" className={appleGlassyCardClass}>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -bottom-12 h-44 w-44 rounded-full bg-gradient-to-br from-amber-300/20 to-sky-300/20 blur-2xl"
            />
            <div className="relative">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#6e6e73] uppercase">
                    VOID PODCAST
                  </p>
                  <h3 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#1d1d1f] sm:text-[1.7rem]">
                    Void Podcast
                  </h3>
                </div>
                <span className={appleIconShellClass}>
                  <PlaySquare size={25} strokeWidth={1.75} aria-hidden="true" />
                </span>
              </div>

              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#6e6e73] sm:text-[15px]">
                อัปเดตเทรนด์และแนวคิดด้าน AI ผ่านพอดแคสต์ที่รับชมและรับฟังได้ทุกที่
              </p>
            </div>

            <div className="relative mt-7 flex items-center justify-between pt-2">
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0066cc] group-hover:underline">
                <span>เปิดชม Void Podcast</span>
                <ArrowRight size={15} aria-hidden="true" />
              </span>
              {podcastCount > 0 && (
                <span className="text-xs font-medium text-[#6e6e73] tabular-nums">
                  {podcastCount} ตอน
                </span>
              )}
            </div>
          </Link>

          {/* Pillar 4: E-Learning */}
          <a
            href="http://202.28.34.38/elearning/"
            target="_blank"
            rel="noopener noreferrer"
            className={appleGlassyCardClass}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -bottom-12 h-44 w-44 rounded-full bg-gradient-to-br from-amber-300/20 to-sky-300/20 blur-2xl"
            />
            <div className="relative">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#6e6e73] uppercase">
                    MSU E-LEARNING
                  </p>
                  <h3 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#1d1d1f] sm:text-[1.7rem]">
                    E-Learning
                  </h3>
                </div>
                <span className={appleIconShellClass}>
                  <MonitorPlay size={25} strokeWidth={1.75} aria-hidden="true" />
                </span>
              </div>

              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#6e6e73] sm:text-[15px]">
                เข้าสู่ระบบการเรียนออนไลน์กลางของมหาวิทยาลัยมหาสารคาม สำหรับรายวิชาและการเรียนการสอน
              </p>
            </div>

            <div className="relative mt-7 flex items-center justify-between pt-2">
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0066cc] group-hover:underline">
                <span>เข้าสู่ระบบ E-Learning</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </span>
              <span className="text-xs font-medium text-[#6e6e73]">
                ระบบกลาง มมส.
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
