"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  BarChart3,
  BookOpen,
  BookPlus,
  Building2,
  CheckSquare,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  GraduationCap,
  Layers3,
  ListChecks,
  Podcast,
  RefreshCw,
  UsersRound,
} from "lucide-react";
import type {
  AdminStatsCategory,
  AdminStatsGroup,
  AdminStatsResponse,
  CourseEnrollmentStat,
} from "@/lib/stats/admin-dashboard";
import {
  getBarScale,
  getSharePercentage,
} from "@/lib/stats/presentation";

type CategoryStat = AdminStatsGroup;
type PodcastViewStat = NonNullable<AdminStatsResponse["analytics"]["podcastViews"]>[number];
type StatCardData = {
  eyebrow: string;
  title: string;
  value: string;
  footer: string;
  icon: React.ReactNode;
  accent: string;
  barPct: number | null;
  barLabel?: string;
};
type RecentRow = {
  title: string;
  status?: string;
  statusTone?: "completed" | "progress";
  date: string;
};

const panelClass =
  "admin-glass-card min-w-0 rounded-2xl border border-[#e6ebef] dark:border-[#1c3142]";

const kpiCardClass =
  "admin-kpi-card min-w-0 rounded-2xl border border-[#e6ebef] dark:border-[#1c3142]";

const GRAPH_PALETTE = [
  "#003049",
  "#f77f00",
  "#fcbf49",
  "#2f5a73",
  "#d62828",
  "#6c8ea2",
] as const;

const formatNumber = (value: number) => value.toLocaleString("th-TH");
const dateTimeFormatter = new Intl.DateTimeFormat("th-TH", {
  dateStyle: "medium",
  timeStyle: "short",
});

function StatCard({
  eyebrow,
  title,
  value,
  footer,
  icon,
  accent,
  barPct,
  barLabel,
}: StatCardData) {
  return (
    <article className={`${kpiCardClass} flex flex-col justify-between gap-3 p-5`}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#6c8ea2] dark:text-[#9fb7c5]">
            {eyebrow}
          </p>
          <h2 className="mt-0.5 text-xs font-medium text-[#2f5a73] dark:text-slate-300">
            {title}
          </h2>
          <p className="mt-1 text-2xl font-bold tracking-tight tabular-nums text-[#003049] dark:text-white">
            {value}
          </p>
        </div>
        <div
          aria-hidden="true"
          className={`flex size-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br ${accent} text-white shadow-sm`}
        >
          {icon}
        </div>
      </div>

      {barPct !== null ? (
        <div className="space-y-1.5">
          <div
            role="progressbar"
            aria-label={barLabel ?? title}
            aria-valuenow={barPct}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-1.5 overflow-hidden rounded-full bg-[#e3ecf1] dark:bg-[#1a3244]"
          >
            <div
              className={`stats-bar-fill h-full rounded-full bg-linear-to-r ${accent}`}
              style={{ width: `${barPct}%` }}
            />
          </div>
          <p className="text-[11px] leading-4 text-[#6c8ea2] dark:text-[#9fb7c5]">{footer}</p>
        </div>
      ) : (
        <p className="border-t border-[#f2f6f8] pt-2 text-[11px] leading-4 text-[#6c8ea2] dark:border-[#162938] dark:text-[#9fb7c5]">
          {footer}
        </p>
      )}
    </article>
  );
}

function EmptyPanel({ label }: { label: string }) {
  return (
    <div className="admin-glass-card--soft flex min-h-48 flex-col items-center justify-center rounded-xl border border-dashed border-[#c9d8e1] px-5 text-center dark:border-[#243c50]">
      <div className="rounded-xl bg-[#fff4e6] p-3 text-[#b35900] dark:bg-[#f77f00]/20 dark:text-[#fcbf49]">
        <BarChart3 size={20} />
      </div>
      <p className="mt-3 text-sm font-semibold text-[#003049] dark:text-white">{label}</p>
      <p className="mt-1 text-xs text-[#6c8ea2] dark:text-[#9fb7c5]">
        ข้อมูลจะแสดงเมื่อมีการใช้งานในระบบ
      </p>
    </div>
  );
}

function CategoryBarsSection({ categories }: { categories: AdminStatsCategory[] }) {
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(
    () => categories[0]?.name ?? null,
  );

  const visibleCategories = showAllCategories ? categories : categories.slice(0, 5);
  const maximum = categories.reduce((max, category) => Math.max(max, category.count), 1);

  return (
    <section className={`${panelClass} flex flex-col p-5 xl:col-span-7`}>
      <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#b35900] dark:text-[#fcbf49]">
            CATEGORY ANALYTICS
          </p>
          <h2 className="mt-0.5 text-base font-bold text-[#003049] dark:text-white">
            จำนวนการลงทะเบียนแยกตามหมวดหมู่
          </h2>
          <p className="text-xs text-[#6c8ea2] dark:text-[#9fb7c5]">
            คลิกที่แต่ละหมวดหมู่เพื่อดูรายชื่อหลักสูตรภายในหมวด
          </p>
        </div>
        {categories.length > 5 && (
          <button
            type="button"
            aria-expanded={showAllCategories}
            aria-controls="category-bars-list"
            onClick={() => setShowAllCategories((showingAll) => !showingAll)}
            className="rounded-lg bg-[#f2f6f8] px-3 py-1.5 text-xs font-semibold text-[#003049] transition-colors hover:bg-[#e3ecf1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f77f00] dark:bg-[#132635] dark:text-slate-200 dark:hover:bg-[#1a3244]"
          >
            {showAllCategories ? "ย่อรายการ" : `ดูทั้งหมด (${formatNumber(categories.length)})`}
          </button>
        )}
      </div>

      {!categories.length ? (
        <EmptyPanel label="ยังไม่มีข้อมูลหมวดหมู่" />
      ) : (
        <div
          id="category-bars-list"
          className={`flex-1 space-y-3 ${showAllCategories ? "max-h-[32rem] overflow-y-auto pr-1" : ""}`}
        >
          {visibleCategories.map((category, index) => {
            const isExpanded = expandedCategory === category.name;
            const courseListId = `category-courses-${index}`;
            const barGradient =
              index % 2 === 0
                ? "linear-gradient(90deg, #003049 0%, #34758f 100%)"
                : "linear-gradient(90deg, #b35900 0%, #f77f00 100%)";

            return (
              <div
                key={`${category.name}-${index}`}
                className="overflow-hidden rounded-xl border border-[#e6ebef] dark:border-[#1c3142]"
              >
                <button
                  type="button"
                  disabled={!category.courses.length}
                  aria-expanded={category.courses.length ? isExpanded : undefined}
                  aria-controls={category.courses.length ? courseListId : undefined}
                  onClick={() =>
                    setExpandedCategory((current) =>
                      current === category.name ? null : category.name,
                    )
                  }
                  className="w-full p-3.5 text-left transition-colors enabled:hover:bg-[#f6f8fa] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#f77f00] dark:enabled:hover:bg-[#112331]"
                >
                  <div className="mb-2 flex items-center justify-between gap-2 text-xs">
                    <span className="flex min-w-0 items-center gap-1.5 font-semibold text-[#003049] dark:text-white">
                      {category.courses.length > 0 &&
                        (isExpanded ? (
                          <ChevronDown size={14} aria-hidden="true" className="shrink-0 text-[#6c8ea2]" />
                        ) : (
                          <ChevronRight size={14} aria-hidden="true" className="shrink-0 text-[#6c8ea2]" />
                        ))}
                      <span className="truncate">{category.name}</span>
                      {category.courses.length > 0 && (
                        <span className="shrink-0 text-[11px] font-normal text-[#6c8ea2] dark:text-[#9fb7c5]">
                          ({formatNumber(category.courses.length)} หลักสูตร)
                        </span>
                      )}
                    </span>
                    <span className="shrink-0 font-bold tabular-nums text-[#003049] dark:text-[#fcbf49]">
                      {formatNumber(category.count)} ครั้ง
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[#e3ecf1] dark:bg-[#1a3244]">
                    <div
                      className="stats-bar-fill h-full rounded-full"
                      style={{
                        width: `${Math.max(category.count > 0 ? 6 : 0, getBarScale(category.count, maximum))}%`,
                        background: barGradient,
                      }}
                    />
                  </div>
                </button>
                {category.courses.length > 0 && isExpanded && (
                  <ul
                    id={courseListId}
                    className="max-h-56 space-y-1.5 overflow-y-auto border-t border-[#e6ebef] bg-[#f6f8fa] px-4 py-2.5 dark:border-[#1c3142] dark:bg-[#112331]"
                  >
                    {category.courses.map((course) => (
                      <li
                        key={course.id}
                        className="flex items-center justify-between gap-3 text-xs"
                      >
                        <span
                          className="min-w-0 truncate text-[#2f5a73] dark:text-slate-300"
                          title={course.title}
                        >
                          • {course.title}
                        </span>
                        <span className="shrink-0 font-semibold tabular-nums text-[#003049] dark:text-white">
                          {formatNumber(course.count)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

function FacultyDonutSection({ faculties }: { faculties: CategoryStat[] }) {
  const [hoveredSlice, setHoveredSlice] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  const total = faculties.reduce((sum, faculty) => sum + faculty.count, 0);
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  let cumulativeLength = 0;
  const slices: { length: number; offset: number }[] = [];
  for (const faculty of faculties) {
    const length = total > 0 ? (faculty.count / total) * circumference : 0;
    slices.push({ length, offset: cumulativeLength });
    cumulativeLength += length;
  }
  const activeFaculty = hoveredSlice === null ? null : faculties[hoveredSlice];

  return (
    <section className={`${panelClass} flex flex-col p-5 xl:col-span-5`}>
      <div className="mb-4">
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#b35900] dark:text-[#fcbf49]">
          FACULTY &amp; UNIT SHARE
        </p>
        <h2 className="mt-0.5 text-base font-bold text-[#003049] dark:text-white">
          สัดส่วนผู้เรียนตามคณะและหน่วยงาน
        </h2>
        <p className="text-xs text-[#6c8ea2] dark:text-[#9fb7c5]">
          นำเมาส์ชี้บนกราฟเพื่อดูจำนวนและร้อยละของแต่ละหน่วยงาน
        </p>
      </div>

      {!faculties.length ? (
        <EmptyPanel label="ยังไม่มีข้อมูลผู้เรียน" />
      ) : (
        <div className="flex flex-1 flex-col justify-between gap-4">
          <div className="relative mx-auto h-52 w-52">
            <svg
              viewBox="0 0 120 120"
              className="h-full w-full -rotate-90"
              role="group"
              onMouseLeave={() => setHoveredSlice(null)}
              onMouseMove={(event) => {
                if (
                  event.target === event.currentTarget ||
                  (event.target instanceof Element && !event.target.hasAttribute("stroke-dasharray"))
                ) {
                  setHoveredSlice(null);
                }
              }}
              aria-label="สัดส่วนผู้เรียนตามคณะและหน่วยงาน"
            >
              <circle
                cx="60"
                cy="60"
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeWidth="16"
                className="text-[#e3ecf1] dark:text-[#1a3244]"
              />
              {faculties.map((faculty, index) => {
                const { length, offset } = slices[index];
                if (length === 0) return null;
                const segment = Math.max(0.5, length - Math.min(1.8, length * 0.14));
                const isActive = hoveredSlice === index;
                const isDimmed = hoveredSlice !== null && !isActive;

                return (
                  <circle
                    key={`${faculty.name}-${index}`}
                    cx="60"
                    cy="60"
                    r={radius}
                    fill="none"
                    stroke={GRAPH_PALETTE[index % GRAPH_PALETTE.length]}
                    strokeWidth={isActive ? "19" : "16"}
                    strokeDasharray={`${segment} ${circumference}`}
                    strokeDashoffset={-offset}
                    className={`cursor-pointer transition-all duration-200 ${isDimmed ? "opacity-30" : "opacity-100"}`}
                    onMouseEnter={() => setHoveredSlice(index)}
                    onFocus={() => setHoveredSlice(index)}
                    onBlur={() => setHoveredSlice(null)}
                    tabIndex={0}
                    aria-label={`${faculty.name}: ${formatNumber(faculty.count)} คน`}
                  />
                );
              })}
            </svg>
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-center">
              <div className="max-w-[7.5rem] px-1">
                <p className="truncate text-[10px] font-bold uppercase tracking-wider text-[#6c8ea2] dark:text-[#9fb7c5]">
                  {activeFaculty ? "หน่วยงาน" : "ผู้เรียนรวม"}
                </p>
                <p className="mt-0.5 text-2xl font-bold tracking-tight tabular-nums text-[#003049] dark:text-white">
                  {formatNumber(activeFaculty?.count ?? total)}
                </p>
                <p className="mx-auto max-w-24 truncate text-[11px] font-medium text-[#2f5a73] dark:text-slate-300">
                  {activeFaculty ? activeFaculty.name : "คน"}
                </p>
              </div>
            </div>
            {activeFaculty && (
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.15 }}
                role="status"
                className="admin-chart-tooltip pointer-events-none absolute inset-x-0 top-full z-10 -mt-2 rounded-xl bg-[#001f30] px-3 py-2 text-center text-xs text-white shadow-md ring-1 ring-white/10 [overflow-wrap:anywhere]"
              >
                <p className="font-semibold">{activeFaculty.name}</p>
                <p className="mt-0.5 text-[#fcbf49]">
                  {formatNumber(activeFaculty.count)} คน · {getSharePercentage(activeFaculty.count, total)}
                </p>
              </motion.div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
            {faculties.map((faculty, index) => {
              const isHovered = hoveredSlice === index;
              return (
                <div
                  key={`${faculty.name}-legend-${index}`}
                  className={`flex cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 transition-colors ${
                    isHovered
                      ? "bg-[#e3ecf1] dark:bg-[#1a3244]"
                      : "bg-[#f6f8fa] hover:bg-[#e3ecf1]/70 dark:bg-[#112331] dark:hover:bg-[#1a3244]/80"
                  }`}
                  onMouseEnter={() => setHoveredSlice(index)}
                  onMouseLeave={() => setHoveredSlice(null)}
                  onFocus={() => setHoveredSlice(index)}
                  onBlur={() => setHoveredSlice(null)}
                  tabIndex={0}
                >
                  <span className="flex min-w-0 items-center gap-1.5">
                    <span
                      className="size-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: GRAPH_PALETTE[index % GRAPH_PALETTE.length] }}
                    />
                    <span className="truncate text-[#2f5a73] dark:text-slate-300">
                      {faculty.name}
                    </span>
                  </span>
                  <span className="shrink-0 font-bold tabular-nums text-[#003049] dark:text-white">
                    {getSharePercentage(faculty.count, total)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}

export function CertificateOverview({ certificates }: { certificates: CategoryStat[] }) {
  const total = certificates.reduce((sum, item) => sum + item.count, 0);
  const maximum = Math.max(0, ...certificates.map((item) => item.count));
  const highlighted = certificates.findIndex((item) => item.count === maximum);

  return (
    <div className="flex h-full flex-col">
      <div className="mb-4 flex items-start justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#b35900] dark:text-[#fcbf49]">
            LEARNER COMPLETION
          </p>
          <h2 className="mt-0.5 text-base font-bold text-[#003049] dark:text-white">
            สถานะการเรียนของผู้เรียน
          </h2>
          <p className="text-xs text-[#6c8ea2] dark:text-[#9fb7c5]">
            ผู้เรียนแต่ละคนนับหนึ่งครั้งตามสถานะล่าสุด
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-[#fff4e6] px-2.5 py-1 text-xs font-bold tabular-nums text-[#b35900] dark:bg-[#f77f00]/20 dark:text-[#fcbf49]">
          รวม {formatNumber(total)} คน
        </span>
      </div>

      {total === 0 ? (
        <EmptyPanel label="ยังไม่มีข้อมูลสถานะการเรียน" />
      ) : (
        <div className="my-auto grid grid-cols-2 gap-4 pt-2 text-center sm:gap-6">
          {certificates.map((item, index) => {
            const isHighlighted = index === highlighted;
            const share = getSharePercentage(item.count, total);
            return (
              <div
                key={item.name}
                className="flex min-w-0 flex-col items-center rounded-xl border border-[#e6ebef] bg-[#f6f8fa] px-3 py-4 dark:border-[#1c3142] dark:bg-[#112331]"
              >
                <strong className="text-sm font-bold tabular-nums text-[#003049] dark:text-white">
                  {formatNumber(item.count)} คน
                </strong>
                <span
                  className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums ${
                    isHighlighted
                      ? "bg-[#fff4e6] text-[#b35900] dark:bg-[#f77f00]/20 dark:text-[#fcbf49]"
                      : "bg-[#e3ecf1] text-[#003049] dark:bg-[#1a3244] dark:text-slate-200"
                  }`}
                >
                  {share}
                </span>
                <div
                  className="mx-auto my-4 flex h-36 w-14 items-end overflow-hidden rounded-t-lg border-b-2 border-[#c9d8e1] bg-white dark:border-[#284256] dark:bg-[#0b1822] sm:w-16"
                  aria-hidden="true"
                >
                  <div
                    className={`stats-bar-fill--vertical w-full rounded-t-lg ${
                      isHighlighted ? "bg-[#f77f00]" : "bg-[#003049] dark:bg-[#34758f]"
                    }`}
                    style={{
                      height: `${getBarScale(item.count, maximum)}%`,
                    }}
                  />
                </div>
                <p className="text-xs font-medium leading-5 text-[#2f5a73] dark:text-slate-300">
                  {index === 0
                    ? "เรียนสำเร็จอย่างน้อยหนึ่งหลักสูตร"
                    : "ยังไม่มีหลักสูตรที่เรียนสำเร็จ"}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function CourseRankingSection({ courses }: { courses: CourseEnrollmentStat[] }) {
  const [showAllCourses, setShowAllCourses] = useState(false);

  const visibleCourses = showAllCourses ? courses : courses.slice(0, 5);
  const maxVal = Math.max(...courses.map((course) => course._count.enrollments), 1);

  return (
    <section className={`${panelClass} flex flex-col p-5 xl:col-span-6`}>
      <div className="mb-4 flex items-start justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#b35900] dark:text-[#fcbf49]">
            TOP COURSES
          </p>
          <h2 className="mt-0.5 text-base font-bold text-[#003049] dark:text-white">
            อันดับหลักสูตรยอดนิยม
          </h2>
          <p className="text-xs text-[#6c8ea2] dark:text-[#9fb7c5]">
            เรียงตามจำนวนการลงทะเบียนเรียนสะสม
          </p>
        </div>
        {courses.length > 5 && (
          <button
            type="button"
            aria-expanded={showAllCourses}
            aria-controls="course-ranking-list"
            onClick={() => setShowAllCourses((showingAll) => !showingAll)}
            className="rounded-lg bg-[#f2f6f8] px-3 py-1.5 text-xs font-semibold text-[#003049] transition-colors hover:bg-[#e3ecf1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f77f00] dark:bg-[#132635] dark:text-slate-200 dark:hover:bg-[#1a3244]"
          >
            {showAllCourses ? "ย่อรายการ" : `ดูทั้งหมด (${formatNumber(courses.length)})`}
          </button>
        )}
      </div>

      {!courses.length ? (
        <EmptyPanel label="ยังไม่มีหลักสูตรที่มีการลงทะเบียน" />
      ) : (
        <div
          id="course-ranking-list"
          className={`flex-1 space-y-3 ${showAllCourses ? "max-h-[32rem] overflow-y-auto pr-1" : ""}`}
        >
          {visibleCourses.map((course, index) => {
            const rankBg =
              index === 0
                ? "bg-[#fcbf49] text-[#001f30]"
                : index === 1
                  ? "bg-[#003049] text-white dark:bg-[#f77f00]"
                  : "bg-[#e3ecf1] text-[#003049] dark:bg-[#1a3244] dark:text-slate-200";

            return (
              <div key={course.id} className="flex items-center gap-3">
                <span
                  className={`flex size-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold tabular-nums ${rankBg}`}
                >
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className="truncate font-semibold text-[#003049] dark:text-white"
                      title={course.title}
                    >
                      {course.title}
                    </span>
                    <span className="shrink-0 font-bold tabular-nums text-[#b35900] dark:text-[#fcbf49]">
                      {formatNumber(course._count.enrollments)}
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-[#e3ecf1] dark:bg-[#1a3244]">
                    <div
                      className="stats-bar-fill h-full rounded-full bg-[#003049] dark:bg-[#f77f00]"
                      style={{
                        width: `${Math.max(course._count.enrollments > 0 ? 6 : 0, getBarScale(course._count.enrollments, maxVal))}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

function parsePodcastViewCount(value: string | null): bigint | null {
  if (value === null || !/^\d+$/.test(value)) return null;
  try {
    return BigInt(value);
  } catch {
    return null;
  }
}

function VideoViewsAnalytics({
  videos,
  counts,
  eyebrow,
  title,
  listId,
  tableAriaLabel,
  nameColumnLabel,
  emptyLabel,
}: {
  videos: PodcastViewStat[];
  counts?: { total: number; published: number };
  eyebrow: string;
  title: string;
  listId: string;
  tableAriaLabel: string;
  nameColumnLabel: string;
  emptyLabel: string;
}) {
  const [showAllVideos, setShowAllVideos] = useState(false);

  if (!videos.length) {
    return (
      <section className={`${panelClass} flex h-full flex-col overflow-hidden`}>
        <div className="border-b border-[#e6ebef] p-5 dark:border-[#1c3142]">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#b35900] dark:text-[#fcbf49]">
            {eyebrow}
          </p>
          <h2 className="mt-0.5 text-base font-bold text-[#003049] dark:text-white">
            {title}
          </h2>
          <p className="mt-0.5 text-xs text-[#6c8ea2] dark:text-[#9fb7c5]">
            ทั้งหมด {formatNumber(counts?.total ?? 0)} · เผยแพร่แล้ว {formatNumber(counts?.published ?? 0)} · ยอดชมไม่พบข้อมูล
          </p>
        </div>
        <div className="p-5">
          <EmptyPanel label={emptyLabel} />
        </div>
      </section>
    );
  }

  const rows = videos.map((video) => ({ video, count: parsePodcastViewCount(video.viewCount) }));
  const totalViews = rows.reduce((total, row) => total + (row.count ?? BigInt(0)), BigInt(0));
  const videosWithViews = rows.filter((row) => row.count !== null).length;
  const visibleRows = showAllVideos ? rows : rows.slice(0, 5);

  return (
    <section className={`${panelClass} flex h-full flex-col overflow-hidden`}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e6ebef] p-5 dark:border-[#1c3142]">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#b35900] dark:text-[#fcbf49]">
            {eyebrow}
          </p>
          <h2 className="mt-0.5 text-base font-bold text-[#003049] dark:text-white">
            {title}
          </h2>
          <p className="mt-0.5 text-xs text-[#6c8ea2] dark:text-[#9fb7c5]">
            ทั้งหมด {formatNumber(counts?.total ?? videos.length)} · เผยแพร่แล้ว{" "}
            {formatNumber(counts?.published ?? 0)} ตอน · ยอดชมรวม{" "}
            <strong className="font-semibold text-[#003049] dark:text-white">
              {videosWithViews > 0 ? totalViews.toLocaleString("th-TH") : "ไม่พบข้อมูล"}
            </strong>
          </p>
        </div>
        {rows.length > 5 && (
          <button
            type="button"
            aria-expanded={showAllVideos}
            aria-controls={listId}
            onClick={() => setShowAllVideos((showingAll) => !showingAll)}
            className="rounded-lg bg-[#f2f6f8] px-3 py-1.5 text-xs font-semibold text-[#003049] transition-colors hover:bg-[#e3ecf1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f77f00] dark:bg-[#132635] dark:text-slate-200 dark:hover:bg-[#1a3244]"
          >
            {showAllVideos ? "ย่อรายการ" : `ดูทั้งหมด (${formatNumber(rows.length)})`}
          </button>
        )}
      </div>

      <div
        id={listId}
        className={`flex-1 overflow-x-auto ${showAllVideos ? "max-h-[32rem] overflow-y-auto" : ""}`}
      >
        <table className="w-full border-collapse text-left" aria-label={tableAriaLabel}>
          <thead>
            <tr className="border-b border-[#e6ebef] bg-[#f6f8fa] text-[11px] font-semibold uppercase tracking-wider text-[#6c8ea2] dark:border-[#1c3142] dark:bg-[#112331] dark:text-[#9fb7c5]">
              <th scope="col" className="w-12 whitespace-nowrap px-3 py-3 sm:px-4">อันดับ</th>
              <th scope="col" className="w-full px-3 py-3 sm:px-4">{nameColumnLabel}</th>
              <th scope="col" className="hidden whitespace-nowrap px-3 py-3 sm:table-cell xl:hidden 2xl:table-cell sm:px-4">สถานะ</th>
              <th scope="col" className="whitespace-nowrap px-3 py-3 text-right sm:px-4">ยอดวิว</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e6ebef] text-sm dark:divide-[#1c3142]">
            {visibleRows.map(({ video, count }, index) => (
              <tr
                key={video.id}
                className="transition-colors hover:bg-[#f6f8fa] dark:hover:bg-[#112331]"
              >
                <td className="whitespace-nowrap px-3 py-3 text-xs font-bold tabular-nums text-[#6c8ea2] sm:px-4">
                  {count === null ? "—" : `#${index + 1}`}
                </td>
                <td className="min-w-0 px-3 py-3 sm:px-4">
                  <div
                    className="line-clamp-2 text-xs font-semibold text-[#003049] dark:text-white sm:text-sm"
                    title={video.title}
                  >
                    {video.title}
                  </div>
                  <div className="mt-1 sm:hidden xl:block 2xl:hidden">
                    <span
                      className={`inline-flex whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        video.isPublished
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                          : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                      }`}
                    >
                      {video.isPublished ? "เผยแพร่แล้ว" : "ฉบับร่าง"}
                    </span>
                  </div>
                </td>
                <td className="hidden whitespace-nowrap px-3 py-3 sm:table-cell xl:hidden 2xl:table-cell sm:px-4">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      video.isPublished
                        ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                        : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                    }`}
                  >
                    {video.isPublished ? "เผยแพร่แล้ว" : "ฉบับร่าง"}
                  </span>
                </td>
                <td className="whitespace-nowrap px-3 py-3 text-right text-xs font-bold tabular-nums text-[#003049] dark:text-[#fcbf49] sm:px-4 sm:text-sm">
                  {count?.toLocaleString("th-TH") ?? (
                    <span
                      className="font-medium text-[#6c8ea2] dark:text-[#9fb7c5]"
                      title="ไม่พบข้อมูลยอดชมจาก YouTube"
                    >
                      ไม่พบข้อมูล
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function PodcastAnalytics({
  videos,
  counts,
}: {
  videos: PodcastViewStat[];
  counts?: AdminStatsResponse["counts"]["podcasts"];
}) {
  return (
    <VideoViewsAnalytics
      videos={videos}
      counts={counts}
      eyebrow="PODCAST VIEWS"
      title="อันดับยอดรับชมพอดแคสต์"
      listId="podcast-view-ranking-list"
      tableAriaLabel="ยอดชมพอดแคสต์ แยกตามวิดีโอ"
      nameColumnLabel="ชื่อ Podcast"
      emptyLabel="ยังไม่มีวิดีโอพอดแคสต์"
    />
  );
}

export function LibraryTalkAnalytics({
  videos,
  counts,
}: {
  videos: PodcastViewStat[];
  counts?: AdminStatsResponse["counts"]["libraryTalks"];
}) {
  return (
    <VideoViewsAnalytics
      videos={videos}
      counts={counts}
      eyebrow="LIBRARY TALK VIEWS"
      title="อันดับยอดรับชม MSU Library Talk"
      listId="library-talk-view-ranking-list"
      tableAriaLabel="ยอดชม MSU Library Talk แยกตามวิดีโอ"
      nameColumnLabel="ชื่อรายการ MSU Library Talk"
      emptyLabel="ยังไม่มีวิดีโอ MSU Library Talk"
    />
  );
}

function RecentPanel({
  eyebrow,
  title,
  actionLabel,
  onAction,
  rows,
  emptyLabel,
}: {
  eyebrow: string;
  title: string;
  actionLabel?: string;
  onAction?: () => void;
  rows: RecentRow[];
  emptyLabel: string;
}) {
  return (
    <section className={`${panelClass} flex h-full flex-col p-5`}>
      <div className="mb-4 flex items-start justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#b35900] dark:text-[#fcbf49]">
            {eyebrow}
          </p>
          <h2 className="mt-0.5 text-base font-bold text-[#003049] dark:text-white">{title}</h2>
        </div>
        {actionLabel && onAction && (
          <button
            type="button"
            onClick={onAction}
            className="text-xs font-semibold text-[#003049] hover:underline dark:text-[#fcbf49]"
          >
            {actionLabel}
          </button>
        )}
      </div>

      {rows.length ? (
        <ul className="flex-1 space-y-3">
          {rows.map((row, index) => (
            <li
              key={`${row.title}-${row.date}-${index}`}
              className="flex items-start gap-3 rounded-xl border border-[#e6ebef] bg-[#f6f8fa] p-3 dark:border-[#1c3142] dark:bg-[#112331]"
            >
              <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#e3ecf1] text-[#003049] dark:bg-[#1a3244] dark:text-[#fcbf49]">
                <BookPlus size={15} aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold leading-snug text-[#003049] [overflow-wrap:anywhere] dark:text-white sm:text-sm">
                  {row.title}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-[#6c8ea2] dark:text-[#9fb7c5]">
                  <time dateTime={row.date}>{dateTimeFormatter.format(new Date(row.date))}</time>
                  {row.status && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        row.statusTone === "completed"
                          ? "bg-[#e3ecf1] text-[#003049] dark:bg-[#1a3244] dark:text-slate-200"
                          : "bg-[#fff4e6] text-[#b35900] dark:bg-[#f77f00]/20 dark:text-[#fcbf49]"
                      }`}
                    >
                      {row.status}
                    </span>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="admin-glass-card--soft flex min-h-36 flex-1 items-center justify-center rounded-xl border border-dashed border-[#c9d8e1] px-4 text-center dark:border-[#243c50]">
          <p className="text-xs text-[#6c8ea2] dark:text-[#9fb7c5]">{emptyLabel}</p>
        </div>
      )}
    </section>
  );
}

function MonthlyRegistrations({
  months,
}: {
  months: NonNullable<AdminStatsResponse["analytics"]["monthlyRegistrations"]>;
}) {
  const visible = months.slice(-12);
  const max = Math.max(1, ...visible.map(({ count }) => count));
  const total = visible.reduce((sum, item) => sum + item.count, 0);
  const label = new Intl.DateTimeFormat("th-TH", {
    month: "short",
    year: "2-digit",
    timeZone: "Asia/Bangkok",
  });

  return (
    <section className={`${panelClass} p-5`}>
      <div className="mb-4 flex items-start justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#b35900] dark:text-[#fcbf49]">
            MONTHLY REGISTRATIONS
          </p>
          <h2 className="mt-0.5 text-base font-bold text-[#003049] dark:text-white">
            การลงทะเบียนรายเดือน
          </h2>
          <p className="text-xs text-[#6c8ea2] dark:text-[#9fb7c5]">
            แสดงสูงสุด 12 เดือนล่าสุดที่มีการลงทะเบียน
          </p>
        </div>
        <span className="rounded-full bg-[#fff4e6] px-2.5 py-1 text-xs font-bold tabular-nums text-[#b35900] dark:bg-[#f77f00]/20 dark:text-[#fcbf49]">
          รวม {formatNumber(total)} ครั้ง
        </span>
      </div>
      {visible.length === 0 ? (
        <EmptyPanel label="ยังไม่มีข้อมูลรายเดือน" />
      ) : (
        <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map(({ month, count }, index) => {
            const isLatest = index === visible.length - 1;
            return (
              <li
                key={month}
                className="grid grid-cols-[4.5rem_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-[#e6ebef] bg-[#f6f8fa] px-3 py-2 text-xs dark:border-[#1c3142] dark:bg-[#112331]"
              >
                <time
                  dateTime={month}
                  className={`font-semibold ${
                    isLatest
                      ? "text-[#b35900] dark:text-[#fcbf49]"
                      : "text-[#003049] dark:text-slate-200"
                  }`}
                >
                  {label.format(new Date(`${month}-01T00:00:00+07:00`))}
                </time>
                <div className="h-1.5 overflow-hidden rounded-full bg-[#e3ecf1] dark:bg-[#1a3244]">
                  <div
                    aria-hidden="true"
                    className={`stats-bar-fill h-full rounded-full ${
                      isLatest ? "bg-[#f77f00]" : "bg-[#003049] dark:bg-[#6c8ea2]"
                    }`}
                    style={{
                      width: `${getBarScale(count, max)}%`,
                    }}
                  />
                </div>
                <strong className="tabular-nums text-[#003049] dark:text-white">
                  {formatNumber(count)}
                </strong>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

export default function AdminStats({
  refreshIndex,
  onUpdatedAt,
  onNavigateCourses,
}: {
  refreshIndex: number;
  onUpdatedAt: (value: string) => void;
  onNavigateCourses?: () => void;
}) {
  const [stats, setStats] = useState<AdminStatsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [retryIndex, setRetryIndex] = useState(0);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const fetchStats = async () => {
      try {
        setLoading(true);
        setError(false);
        const prefix = window.location.pathname.startsWith("/etraining/") ? "/etraining" : "";
        const res = await fetch(`${prefix}/api/admin/stats`, { signal: controller.signal });
        if (!res.ok) throw new Error("Failed to fetch stats");
        const data = (await res.json()) as AdminStatsResponse;
        setStats(data);
        onUpdatedAt(data.generatedAt);
      } catch (fetchError) {
        if (!controller.signal.aborted) {
          console.error(fetchError);
          setError(true);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    void fetchStats();
    return () => controller.abort();
  }, [refreshIndex, retryIndex, onUpdatedAt]);

  if (loading) {
    return (
      <div className="space-y-6" aria-label="กำลังโหลดข้อมูลสถิติ" aria-busy="true">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className={`${kpiCardClass} p-5`}>
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <div className="h-3 w-20 animate-pulse rounded bg-[#e3ecf1] dark:bg-[#1a3244]" />
                  <div className="h-3 w-28 animate-pulse rounded bg-[#eef2f5] dark:bg-[#162938]" />
                  <div className="h-7 w-24 animate-pulse rounded bg-[#e3ecf1] dark:bg-[#1a3244]" />
                </div>
                <div className="size-11 animate-pulse rounded-xl bg-[#eef2f5] dark:bg-[#162938]" />
              </div>
              <div className="mt-4 h-3 w-40 animate-pulse rounded bg-[#eef2f5] dark:bg-[#162938]" />
            </div>
          ))}
        </div>

        <div className={`${panelClass} p-4`}>
          <div className="mb-3 h-4 w-56 animate-pulse rounded bg-[#e3ecf1] dark:bg-[#1a3244]" />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {Array.from({ length: 6 }, (_, index) => (
              <div key={index} className="h-14 animate-pulse rounded-xl bg-[#f6f8fa] dark:bg-[#112331]" />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
          <div className={`${panelClass} h-72 animate-pulse xl:col-span-7`} />
          <div className={`${panelClass} h-72 animate-pulse xl:col-span-5`} />
        </div>
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className={`${panelClass} flex min-h-80 flex-col items-center justify-center px-6 py-10 text-center`}>
        <div className="rounded-2xl bg-[#fff1f0] p-4 text-[#d62828] dark:bg-red-500/15 dark:text-red-400">
          <Activity size={28} />
        </div>
        <p className="mt-4 text-lg font-bold text-[#003049] dark:text-white">
          ไม่สามารถโหลดข้อมูลสถิติได้
        </p>
        <p className="mt-1 text-sm text-[#6c8ea2] dark:text-[#9fb7c5]">
          เกิดข้อผิดพลาดในการเชื่อมต่อข้อมูล กรุณาลองโหลดใหม่อีกครั้ง
        </p>
        <button
          type="button"
          onClick={() => setRetryIndex((value) => value + 1)}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#003049] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#00263a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f77f00] dark:bg-[#f77f00] dark:hover:bg-[#d96b00]"
        >
          <RefreshCw size={14} aria-hidden="true" />
          <span>ลองอีกครั้ง</span>
        </button>
      </div>
    );
  }

  const isSystemAdmin = stats.scope.type === "system";
  const { counts } = stats;
  const { enrollments, quizAttempts, lessonProgress } = counts;
  const podcasts = isSystemAdmin ? counts.podcasts : undefined;

  const enrollRate = getBarScale(enrollments.completed, enrollments.total);
  const lessonRate = getBarScale(lessonProgress.completed, lessonProgress.total);
  const quizRate = getBarScale(quizAttempts.passed, quizAttempts.total);

  const statCards: StatCardData[] = [
    {
      eyebrow: "LEARNERS",
      title: "ผู้เข้าอบรมทั้งหมด",
      value: formatNumber(counts.learners),
      footer: isSystemAdmin
        ? `ครอบคลุม ${formatNumber(counts.organizations ?? 0)} คณะและหน่วยงาน`
        : "ผู้เรียนภายใต้หน่วยงานของคุณ",
      icon: <UsersRound size={20} />,
      accent: "from-[#003049] to-[#2f5a73]",
      barPct: null,
    },
    {
      eyebrow: "ENROLLMENTS",
      title: "การลงทะเบียนเรียน",
      value: formatNumber(enrollments.total),
      footer: `เรียนจบ ${formatNumber(enrollments.completed)} · กำลังเรียน ${formatNumber(enrollments.inProgress)}`,
      icon: <GraduationCap size={20} />,
      accent: "from-[#f77f00] to-[#fcbf49]",
      barPct: enrollRate,
      barLabel: `อัตราเรียนจบ ${enrollRate}%`,
    },
    {
      eyebrow: "QUIZ & LESSONS",
      title: "อัตราผ่านแบบทดสอบ",
      value: `${quizRate}%`,
      footer: `ผ่าน ${formatNumber(quizAttempts.passed)}/${formatNumber(quizAttempts.total)} ครั้ง · บทเรียนจบ ${lessonRate}%`,
      icon: <BarChart3 size={20} />,
      accent: "from-[#17607a] to-[#6c8ea2]",
      barPct: quizRate,
      barLabel: `อัตราผ่านแบบทดสอบ ${quizRate}%`,
    },
    {
      eyebrow: podcasts ? "COURSES & PODCASTS" : "COURSES",
      title: podcasts ? "หลักสูตรและพอดแคสต์" : "หลักสูตรในหน่วยงาน",
      value: podcasts
        ? `${formatNumber(counts.courses)} / ${formatNumber(podcasts.total)}`
        : `${formatNumber(counts.courses)} หลักสูตร`,
      footer: podcasts
        ? `พอดแคสต์เผยแพร่แล้ว ${formatNumber(podcasts.published)}/${formatNumber(podcasts.total)} ตอน`
        : `${formatNumber(counts.categories)} หมวดหมู่ · ${formatNumber(counts.lessons)} บทเรียน`,
      icon: podcasts ? <Podcast size={20} /> : <BookOpen size={20} />,
      accent: "from-[#b35900] to-[#f77f00]",
      barPct: null,
    },
  ];

  const inventoryItems: ReadonlyArray<{
    th: string;
    val: number | undefined;
    icon: React.ReactNode;
  }> = [
    { th: "หมวดหมู่", val: counts.categories, icon: <Layers3 size={16} aria-hidden="true" /> },
    { th: "บทเรียน", val: counts.lessons, icon: <BookOpen size={16} aria-hidden="true" /> },
    { th: "แบบทดสอบ", val: counts.quizzes, icon: <Activity size={16} aria-hidden="true" /> },
    { th: "คำถาม", val: counts.questions, icon: <CircleHelp size={16} aria-hidden="true" /> },
    { th: "ตัวเลือก", val: counts.options, icon: <ListChecks size={16} aria-hidden="true" /> },
    isSystemAdmin
      ? { th: "หน่วยงาน", val: counts.organizations, icon: <Building2 size={16} aria-hidden="true" /> }
      : { th: "การเข้าเรียน", val: lessonProgress.total, icon: <CheckSquare size={16} aria-hidden="true" /> },
  ];

  return (
    <div className="space-y-6">
      {/* Tier 1: 4 Primary Executive KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => (
          <StatCard key={card.eyebrow} {...card} />
        ))}
      </div>

      {/* Tier 2: Compact Structural Inventory Strip */}
      <section className={`${panelClass} p-4`}>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span aria-hidden="true" className="h-4 w-1.5 rounded-full bg-[#f77f00]" />
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#2f5a73] dark:text-[#9fb7c5]">
              โครงสร้างคลังเนื้อหาในระบบ (Content Inventory)
            </h2>
          </div>
          <span className="text-[11px] text-[#6c8ea2] dark:text-[#9fb7c5]">
            {isSystemAdmin ? "ข้อมูลทั้งหมดในระบบ" : "ข้อมูลเฉพาะหน่วยงาน"}
          </span>
        </div>
        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {inventoryItems.map((item) => (
            <div
              key={item.th}
              className="flex items-center gap-3 rounded-xl border border-[#e6ebef] bg-[#f6f8fa] p-3 dark:border-[#1c3142] dark:bg-[#112331]"
            >
              <div className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-[#e6ebef] bg-white text-[#003049] dark:border-[#1c3142] dark:bg-[#0b1822] dark:text-[#fcbf49]">
                {item.icon}
              </div>
              <div className="min-w-0">
                <dd className="text-sm font-bold leading-tight tabular-nums text-[#003049] dark:text-white">
                  {item.val === undefined ? "—" : formatNumber(item.val)}
                </dd>
                <dt className="truncate text-[11px] text-[#6c8ea2] dark:text-[#9fb7c5]">
                  {item.th}
                </dt>
              </div>
            </div>
          ))}
        </dl>
      </section>

      {/* Analytics Row 1: CategoryBars (7 cols) + FacultyDonut (5 cols) */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <CategoryBarsSection categories={stats.analytics.categoryStats} />
        <FacultyDonutSection faculties={stats.analytics.facultyStats} />
      </div>

      {/* Analytics Row 2: CertificateOverview (6 cols) + CourseRanking (6 cols) */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <section className={`${panelClass} flex flex-col p-5 xl:col-span-6`}>
          <CertificateOverview certificates={stats.analytics.certificateStats} />
        </section>
        <CourseRankingSection courses={stats.analytics.courseEnrollmentStats} />
      </div>

      {/* Analytics Row 3: Video Views — Podcast + MSU Library Talk (ADMIN only) */}
      {isSystemAdmin && (
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
          <div className="min-w-0 xl:col-span-6">
            <PodcastAnalytics
              videos={stats.analytics.podcastViews ?? []}
              counts={counts.podcasts}
            />
          </div>
          <div className="min-w-0 xl:col-span-6">
            <LibraryTalkAnalytics
              videos={stats.analytics.libraryTalkViews ?? []}
              counts={counts.libraryTalks}
            />
          </div>
        </div>
      )}

      {/* Analytics Row 4: Recent Courses */}
      <div className="grid grid-cols-1 gap-5">
        <div className="min-w-0">
          <RecentPanel
            eyebrow="RECENT ACTIVITY"
            title="หลักสูตรที่เพิ่มล่าสุด"
            actionLabel="จัดการหลักสูตร"
            onAction={onNavigateCourses}
            rows={stats.recent.courses.map((item) => ({
              title: item.title,
              date: item.createdAt,
            }))}
            emptyLabel="ยังไม่มีหลักสูตร"
          />
        </div>
      </div>

      {/* Additional activity sections preserved from AdminStatsResponse */}
      {stats.recent.enrollments.length > 0 && (
        <RecentPanel
          eyebrow="RECENT ENROLLMENTS"
          title="การลงทะเบียนล่าสุด"
          rows={stats.recent.enrollments.map((item) => ({
            title: item.courseTitle,
            date: item.enrolledAt,
            status: item.status === "COMPLETED" ? "เรียนสำเร็จ" : "กำลังเรียน",
            statusTone: item.status === "COMPLETED" ? "completed" : "progress",
          }))}
          emptyLabel="ยังไม่มีการลงทะเบียน"
        />
      )}

      {stats.analytics.monthlyRegistrations && (
        <MonthlyRegistrations months={stats.analytics.monthlyRegistrations} />
      )}
    </div>
  );
}
