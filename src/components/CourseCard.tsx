// src/components/CourseCard.tsx
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import type { Course } from "@/data/courses";

type CourseCardProps = {
  course: Course;
};

function formatTotalDuration(
  lessons?: Array<{ duration?: number | null }>
): string | null {
  if (!lessons || lessons.length === 0) return null;
  const totalSeconds = lessons.reduce(
    (sum, lesson) => sum + (lesson.duration && lesson.duration > 0 ? lesson.duration : 0),
    0
  );
  if (totalSeconds <= 0) return null;
  const totalMinutes = Math.max(1, Math.round(totalSeconds / 60));
  if (totalMinutes < 60) {
    return `${totalMinutes} นาที`;
  }
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return mins > 0 ? `${hours} ชม. ${mins} น.` : `${hours} ชม.`;
}

export default function CourseCard({ course }: CourseCardProps) {
  const imageUrl = course.imageUrl || "/bg-hero.jpg";
  const lessonCount = course._count?.lessons ?? course.lessons?.length ?? 0;
  const durationLabel = formatTotalDuration(course.lessons);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[16px] border border-slate-200/80 bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-400/70 hover:shadow-md">
      <Link
        href={`/courses/${course.id}`}
        className="flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100">
          <Image
            src={imageUrl}
            alt={course.title}
            width={640}
            height={400}
            unoptimized
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
          {course.category?.name && (
            <span className="absolute top-3 left-3 inline-flex items-center rounded-full border border-white/60 bg-white/90 px-3 py-1 text-xs font-semibold text-slate-900 backdrop-blur-sm">
              {course.category.name}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5">
          {(lessonCount > 0 || durationLabel) && (
            <div className="mb-2.5 flex flex-wrap items-center gap-3 text-xs font-medium text-slate-500">
              {lessonCount > 0 && (
                <span className="inline-flex items-center gap-1">
                  <BookOpen size={13} className="text-amber-600" aria-hidden="true" />
                  {lessonCount} บทเรียน
                </span>
              )}
              {durationLabel && (
                <span className="inline-flex items-center gap-1">
                  <Clock size={13} className="text-amber-600" aria-hidden="true" />
                  {durationLabel}
                </span>
              )}
            </div>
          )}

          <h3 className="line-clamp-2 text-base font-semibold leading-snug text-slate-900 transition-colors group-hover:text-amber-700 sm:text-[17px]">
            {course.title}
          </h3>

          <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-600">
            {course.description}
          </p>

          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5 text-sm font-semibold text-slate-900">
            <span>เข้าเรียนหลักสูตร</span>
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition-colors duration-200 group-hover:bg-amber-500 group-hover:text-white">
              <ArrowRight size={14} aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
