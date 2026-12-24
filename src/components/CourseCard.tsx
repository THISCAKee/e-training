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
    <article className="group flex h-full flex-col overflow-hidden rounded-[20px] bg-white shadow-[2px_4px_12px_rgba(0,0,0,0.06)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.015] hover:shadow-[4px_12px_28px_rgba(0,0,0,0.1)]">
      <Link
        href={`/courses/${course.id}`}
        className="flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066cc]"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#f5f5f7]">
          <Image
            src={imageUrl}
            alt={course.title}
            width={640}
            height={400}
            unoptimized
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          {course.category?.name && (
            <span className="absolute top-3 left-3 inline-flex items-center rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#1d1d1f] shadow-2xs backdrop-blur-md">
              {course.category.name}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-6">
          {(lessonCount > 0 || durationLabel) && (
            <div className="mb-2 flex flex-wrap items-center gap-3 text-xs font-medium text-[#6e6e73]">
              {lessonCount > 0 && (
                <span className="inline-flex items-center gap-1">
                  <BookOpen size={13} aria-hidden="true" />
                  {lessonCount} บทเรียน
                </span>
              )}
              {durationLabel && (
                <span className="inline-flex items-center gap-1">
                  <Clock size={13} aria-hidden="true" />
                  {durationLabel}
                </span>
              )}
            </div>
          )}

          <h3 className="line-clamp-2 text-lg font-semibold leading-snug tracking-[-0.015em] text-[#1d1d1f]">
            {course.title}
          </h3>

          <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-[#6e6e73]">
            {course.description}
          </p>

          <div className="mt-5 flex items-center justify-between pt-1 text-sm font-medium text-[#0066cc]">
            <span className="group-hover:underline">เข้าเรียนหลักสูตร</span>
            <ArrowRight
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </div>
        </div>
      </Link>
    </article>
  );
}
