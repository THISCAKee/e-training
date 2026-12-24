import prisma from "@/lib/prisma";
import type { Course } from "@/data/courses";
import type { HeroSlideItem, HeroStats } from "@/components/HeroCarousel";
import HomeInteractiveShell from "@/components/home/HomeInteractiveShell";
import type { HomeCategoryItem } from "@/components/home/FeaturedCoursesSection";
import type { PodcastHighlightItem } from "@/components/home/PodcastHighlights";
import MediaShowcase from "@/components/home/MediaShowcase";
import CertificateSteps from "@/components/home/CertificateSteps";

export const dynamic = "force-dynamic";

type HomePageData = {
  slides: HeroSlideItem[];
  courses: Course[];
  categories: HomeCategoryItem[];
  stats: HeroStats;
  podcastCount: number;
  podcasts: PodcastHighlightItem[];
  libraryTalkCount: number;
  libraryTalks: PodcastHighlightItem[];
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
      libraryTalkCount,
      libraryTalks,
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
      prisma.podcast.count({
        where: { isPublished: true, channel: "LIBRARY_TALK" },
      }),
      prisma.podcast.findMany({
        where: { isPublished: true, channel: "LIBRARY_TALK" },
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
      libraryTalkCount,
      libraryTalks,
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
      libraryTalkCount: 0,
      libraryTalks: [],
    };
  }
}

export default async function HomePage() {
  const {
    slides,
    courses,
    categories,
    stats,
    podcastCount,
    podcasts,
    libraryTalkCount,
    libraryTalks,
  } = await getHomePageData();

  return (
    <div className="bg-[#f5f5f7] text-[#1d1d1f]">
      <HomeInteractiveShell
        slides={slides}
        stats={stats}
        podcastCount={podcastCount}
        libraryTalkCount={libraryTalkCount}
        courses={courses}
        categories={categories}
      />
      <MediaShowcase
        libraryTalks={libraryTalks}
        libraryTalkCount={libraryTalkCount}
        podcasts={podcasts}
        podcastCount={podcastCount}
      />
      <CertificateSteps />
    </div>
  );
}
