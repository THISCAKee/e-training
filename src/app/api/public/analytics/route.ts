import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getYouTubeStats } from "@/lib/podcasts/youtube-stats";
import {
  buildPublicAnalytics,
  isAuthorizedPublicAnalyticsRequest,
} from "@/lib/stats/public-analytics";

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, x-api-key, Authorization",
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function GET(request: Request) {
  if (!isAuthorizedPublicAnalyticsRequest(request)) {
    return NextResponse.json(
      { error: "Unauthorized: invalid or missing API key" },
      { status: 401, headers: CORS_HEADERS },
    );
  }

  try {
    const [
      learnerCount,
      organizationCount,
      enrollmentGroups,
      quizAttemptGroups,
      usersForFaculty,
      courses,
      enrollmentsForMonthly,
      publishedVideos,
    ] = await Promise.all([
      prisma.user.count({ where: { role: "USER" } }),
      prisma.organization.count(),
      prisma.userCourseEnrollment.groupBy({
        by: ["status"],
        _count: { _all: true },
      }),
      prisma.quizAttempt.groupBy({
        by: ["passed"],
        _count: { _all: true },
      }),
      prisma.user.findMany({
        where: { role: { notIn: ["ADMIN", "ORG_ADMIN"] } },
        select: { faculty: true },
      }),
      prisma.course.findMany({
        select: {
          id: true,
          title: true,
          category: { select: { name: true } },
          _count: { select: { enrollments: true } },
        },
        orderBy: [{ enrollments: { _count: "desc" } }, { id: "asc" }],
      }),
      prisma.userCourseEnrollment.findMany({
        select: { enrolledAt: true },
      }),
      prisma.podcast.findMany({
        where: { isPublished: true },
        select: {
          id: true,
          title: true,
          youtubeVideoId: true,
          category: true,
          channel: true,
        },
        orderBy: [{ order: "asc" }, { id: "desc" }],
      }),
    ]);

    const youtubeStats = await getYouTubeStats(
      publishedVideos.map((video) => video.youtubeVideoId),
    );

    const payload = buildPublicAnalytics({
      learnerCount,
      organizationCount,
      enrollmentGroups,
      quizAttemptGroups,
      usersForFaculty,
      courses,
      enrollmentsForMonthly,
      publishedVideos,
      youtubeStats,
    });

    return NextResponse.json(payload, {
      status: 200,
      headers: {
        ...CORS_HEADERS,
        "Cache-Control": process.env.PUBLIC_ANALYTICS_API_KEY
          ? "private, no-store"
          : "public, s-maxage=60, stale-while-revalidate=300",
      },
    });
  } catch (error) {
    console.error("GET_PUBLIC_ANALYTICS_ERROR", error);
    return NextResponse.json(
      { error: "Failed to load analytics data" },
      { status: 500, headers: CORS_HEADERS },
    );
  }
}
