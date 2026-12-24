import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getYouTubeStats } from "@/lib/podcasts/youtube-stats";

export async function GET() {
  try {
    const [courseEnrollmentStats, libraryTalkVideos] = await Promise.all([
      prisma.course.findMany({
        select: {
          id: true,
          title: true,
          description: true,
          imageUrl: true,
          category: {
            select: {
              name: true,
            },
          },
          _count: {
            select: {
              enrollments: true,
            },
          },
        },
        orderBy: [
          {
            enrollments: {
              _count: "desc",
            },
          },
          {
            title: "asc",
          },
        ],
      }),
      prisma.podcast.findMany({
        where: {
          isPublished: true,
          channel: "LIBRARY_TALK",
        },
        select: {
          id: true,
          title: true,
          youtubeVideoId: true,
          category: true,
        },
        orderBy: [{ order: "asc" }, { id: "desc" }],
      }),
    ]);

    const youtubeStats = await getYouTubeStats(
      libraryTalkVideos.map((video) => video.youtubeVideoId),
    );

    const libraryTalkStats = libraryTalkVideos
      .map((video) => ({
        id: video.id,
        title: video.title,
        youtubeVideoId: video.youtubeVideoId,
        category: video.category,
        viewCount: youtubeStats[video.youtubeVideoId]?.viewCount ?? null,
      }))
      .sort((left, right) => {
        const leftCount =
          left.viewCount !== null && /^\d+$/.test(left.viewCount)
            ? BigInt(left.viewCount)
            : null;
        const rightCount =
          right.viewCount !== null && /^\d+$/.test(right.viewCount)
            ? BigInt(right.viewCount)
            : null;
        if (leftCount === null)
          return rightCount === null ? left.id - right.id : 1;
        if (rightCount === null) return -1;
        return leftCount === rightCount
          ? left.id - right.id
          : leftCount > rightCount
            ? -1
            : 1;
      });

    return NextResponse.json(
      { courseEnrollmentStats, libraryTalkStats },
      { status: 200 },
    );
  } catch (error) {
    console.error("GET_PUBLIC_STATS_ERROR", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
