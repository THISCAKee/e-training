import prisma from "@/lib/prisma";
import type { Course } from "@/data/courses";
import type { HeroSlideItem, HeroStats } from "@/components/HeroCarousel";
import HomeInteractiveShell from "@/components/home/HomeInteractiveShell";
import type { HomeCategoryItem } from "@/components/home/FeaturedCoursesSection";
import PodcastHighlights, {
  type PodcastHighlightItem,
} from "@/components/home/PodcastHighlights";
import CertificateSteps from "@/components/home/CertificateSteps";

export const dynamic = "force-dynamic";

type HomePageData = {
  slides: HeroSlideItem[];
  courses: Course[];
  categories: HomeCategoryItem[];
  stats: HeroStats;
  podcastCount: number;
  podcasts: PodcastHighlightItem[];
};

async function getHomePageData(): Promise<HomePageData> {
  try {
    const [
      slides,
      courses,
      rawCategories,
      courseCount,
      learnerCount,
      certificateCount,
      podcastCount,
      podcasts,
    ] = await Promise.all([
      prisma.heroSlide.findMany({
        where: { isActive: true },
        orderBy: { order: "asc" },
        select: {
          id: true,
          title: true,
          subtitle: true,
          imageUrl: true,
          linkUrl: true,
        },
      }),
      prisma.course.findMany({
        orderBy: { createdAt: "desc" },
        include: {
          category: { select: { name: true } },
          _count: { select: { lessons: true } },
          lessons: { select: { duration: true } },
        },
      }),
      prisma.category.findMany({
        orderBy: { name: "asc" },
        select: {
          id: true,
          name: true,
          _count: { select: { courses: true } },
        },
      }),
      prisma.course.count(),
      prisma.userCourseEnrollment.count(),
      prisma.userCourseEnrollment.count({
        where: { status: "COMPLETED" },
      }),
      prisma.podcast.count({ where: { isPublished: true, channel: "PODCAST" } }),
      prisma.podcast.findMany({
        where: { isPublished: true, channel: "PODCAST" },
        orderBy: [{ order: "asc" }, { id: "desc" }],
        take: 3,
        select: {
          id: true,
          title: true,
          description: true,
          youtubeVideoId: true,
          category: true,
        },
      }),
    ]);

    const categories: HomeCategoryItem[] = rawCategories.map((cat) => ({
      id: cat.id,
      name: cat.name,
      courseCount: cat._count.courses,
    }));

    return {
      slides,
      courses,
      categories,
      stats: {
        courseCount,
        learnerCount,
        certificateCount,
      },
      podcastCount,
      podcasts,
    };
  } catch (error) {
    console.error("Failed to load homepage data:", error);
    return {
      slides: [],
      courses: [],
      categories: [],
      stats: {
        courseCount: 0,
        learnerCount: 0,
        certificateCount: 0,
      },
      podcastCount: 0,
      podcasts: [],
    };
  }
}

export default async function HomePage() {
  const { slides, courses, categories, stats, podcastCount, podcasts } =
    await getHomePageData();

  return (
    <div className="bg-slate-50 text-slate-900">
      <HomeInteractiveShell
        slides={slides}
        stats={stats}
        podcastCount={podcastCount}
        courses={courses}
        categories={categories}
      />
      <PodcastHighlights podcasts={podcasts} />
      <CertificateSteps />
    </div>
  );
}
