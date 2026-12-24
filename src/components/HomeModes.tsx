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
  "liquid-glass-card group flex min-h-[270px] flex-col justify-between overflow-hidden rounded-[28px] p-7 sm:p-8";

const appleIconShellClass =
  "liquid-glass-icon inline-flex h-14 w-14 items-center justify-center rounded-[18px] text-[#1d1d1f] transition-transform duration-300 group-hover:scale-105";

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
          <div className={`${appleGlassyCardClass} cursor-pointer`}>
            <Link
              href="/courses"
              aria-label="เข้าสู่คอร์ส AI-Training ทั้งหมด"
              className="absolute inset-0 z-10 rounded-[28px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066cc]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -bottom-12 h-44 w-44 rounded-full bg-gradient-to-br from-amber-300/20 to-sky-300/20 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
            />
            <div className="relative z-10 pointer-events-none">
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

              <div className="pointer-events-auto relative z-20 mt-5 flex flex-wrap gap-2">
                {QUICK_CATEGORIES.map((category) => (
                  <Link
                    key={category.label}
                    href={category.href}
                    className="liquid-glass-pill rounded-full px-3 py-1 text-xs font-medium text-[#1d1d1f]"
                  >
                    {category.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pointer-events-none relative z-10 mt-7 flex items-center justify-between pt-2">
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0066cc] group-hover:underline">
                <span>เข้าสู่คอร์ส AI-Training</span>
                <ArrowRight size={15} aria-hidden="true" />
              </span>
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
                  เวทีเสวนาและแลกเปลี่ยนเรียนรู้ เปิดมุมมอง เติมความรู้ จุดประกายแรงบันดาลใจ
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
                อัปเดตเทรนด์และแนวคิดผ่านพอดแคสต์รับฟังได้ทุกที่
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
