import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Headphones,
  Mic,
  MonitorPlay,
} from "lucide-react";

type HomeModesProps = {
  courseCount?: number;
  podcastCount?: number;
  libraryTalkUrl?: string;
};

const QUICK_CATEGORIES = [
  { label: "AI For Creative", href: "/category/AI For Creative" },
  { label: "AI For Life", href: "/category/AI For Life" },
  { label: "AI For Research", href: "/category/AI For Research" },
];

export default function HomeModes({
  courseCount = 0,
  podcastCount = 0,
  libraryTalkUrl,
}: HomeModesProps) {
  return (
    <section
      aria-labelledby="quick-modes-heading"
      className="bg-slate-50 py-14 sm:py-18"
    >
      <div className="mx-auto max-w-7xl px-6">
        
        {/* 4-Card Bento Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {/* Card 1: Featured E-Training Courses (Wide Bento Banner) */}
          <div className="group relative flex flex-col justify-between gap-6 overflow-hidden rounded-[20px] border border-slate-200/80 bg-slate-900 p-7 text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md md:col-span-2 lg:col-span-12 lg:flex-row lg:items-center lg:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -right-12 h-52 w-52 rounded-full bg-amber-500/15 blur-2xl"
            />
            <div className="relative flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-300">
                  <GraduationCap size={24} aria-hidden="true" />
                </span>
                {courseCount > 0 && (
                  <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-amber-200 tabular-nums">
                    {courseCount.toLocaleString("th-TH")} หลักสูตรพร้อมเรียน
                  </span>
                )}
              </div>

              <h3 className="mt-4 text-xl font-bold tracking-tight text-white sm:text-2xl">
                คอร์สอบรม E-Training
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
                เรียนรู้การใช้งาน AI และทักษะดิจิทัลผ่านบทเรียนวิดีโอและแบบทดสอบออนไลน์
                เลือกเรียนตามหมวดหมู่ที่สนใจได้ทันที
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {QUICK_CATEGORIES.map((category) => (
                  <Link
                    key={category.label}
                    href={category.href}
                    className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-slate-100 transition-colors hover:border-amber-400/60 hover:bg-amber-500/20 hover:text-amber-200"
                  >
                    {category.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="relative border-t border-white/10 pt-4 lg:shrink-0 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
              >
                <span>ดูหลักสูตรทั้งหมด</span>
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Card 2: Podcast */}
          <Link
            href="/podcasts"
            className="group flex flex-col justify-between rounded-[20px] border border-slate-200/80 bg-white p-7 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-400/70 hover:shadow-md lg:col-span-4"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 transition-colors group-hover:bg-amber-500 group-hover:text-white">
                  <Headphones size={22} aria-hidden="true" />
                </span>
                {podcastCount > 0 && (
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 tabular-nums">
                    {podcastCount} ตอน
                  </span>
                )}
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-900 group-hover:text-amber-700">
                Podcast
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                อัปเดตเทรนด์และแนวคิดด้าน AI ผ่านวิดีโอพอดแคสต์ที่ฟังและดูได้ทุกที่
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-slate-900">
              <span>เปิดฟัง Podcast</span>
              <ArrowRight
                size={16}
                className="text-amber-600 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </div>
          </Link>

          {/* Card 3: MSU E-Learning */}
          <a
            href="http://202.28.34.38/elearning/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-[20px] border border-slate-200/80 bg-white p-7 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-400/70 hover:shadow-md lg:col-span-4"
          >
            <div>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-800 transition-colors group-hover:bg-slate-900 group-hover:text-amber-400">
                <MonitorPlay size={22} aria-hidden="true" />
              </span>

              <h3 className="mt-5 text-lg font-bold text-slate-900 group-hover:text-amber-700">
                MSU E-Learning
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                เข้าสู่ระบบการเรียนออนไลน์กลางของมหาวิทยาลัยมหาสารคาม สำหรับรายวิชาและการจัดการเรียนการสอน
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-slate-900">
              <span>เข้าสู่ระบบ E-Learning</span>
              <ArrowUpRight
                size={16}
                className="text-amber-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </div>
          </a>

          {/* Card 4: MSU Library Talk */}
          {libraryTalkUrl ? (
            <a
              href={libraryTalkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-[20px] border border-slate-200/80 bg-white p-7 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-400/70 hover:shadow-md md:col-span-2 lg:col-span-4"
            >
              <div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 transition-colors group-hover:bg-amber-500 group-hover:text-white">
                  <Mic size={22} aria-hidden="true" />
                </span>

                <h3 className="mt-5 text-lg font-bold text-slate-900 group-hover:text-amber-700">
                  MSU Library Talk
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  เวทีเสวนาและแลกเปลี่ยนเรียนรู้จากสำนักวิทยบริการ มหาวิทยาลัยมหาสารคาม
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-slate-900">
                <span>รับชม Library Talk</span>
                <ArrowUpRight
                  size={16}
                  className="text-amber-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            </a>
          ) : (
            <Link
              href="/library-talk"
              className="group flex flex-col justify-between rounded-[20px] border border-slate-200/80 bg-white p-7 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-400/70 hover:shadow-md md:col-span-2 lg:col-span-4"
            >
              <div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 transition-colors group-hover:bg-amber-500 group-hover:text-white">
                  <Mic size={22} aria-hidden="true" />
                </span>

                <h3 className="mt-5 text-lg font-bold text-slate-900 group-hover:text-amber-700">
                  MSU Library Talk
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  เวทีเสวนาและแลกเปลี่ยนเรียนรู้จากสำนักวิทยบริการ มหาวิทยาลัยมหาสารคาม
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-slate-900">
                <span>เข้าชม Library Talk</span>
                <ArrowRight
                  size={16}
                  className="text-amber-600 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
