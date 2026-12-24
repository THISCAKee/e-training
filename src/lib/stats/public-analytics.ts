import { timingSafeEqual } from "crypto";
import { groupCoursesByCategory } from "./presentation";

export type VideoViewItem = {
  id: number;
  title: string;
  youtubeVideoId: string;
  category: string | null;
  viewCount: number | null;
};

export type VideoChannelAnalytics = {
  totalPublished: number;
  totalViews: number | null;
  videos: VideoViewItem[];
};

export type PublicAnalyticsResponse = {
  generatedAt: string;
  summary: {
    learners: number;
    organizations: number;
    courses: number;
    enrollments: {
      total: number;
      inProgress: number;
      completed: number;
      completionRate: number;
    };
    quizAttempts: {
      total: number;
      passed: number;
      passRate: number;
    };
  };
  facultyStats: Array<{
    name: string;
    count: number;
  }>;
  categoryStats: Array<{
    name: string;
    count: number;
    courses: Array<{
      id: number;
      title: string;
      count: number;
    }>;
  }>;
  popularCourses: Array<{
    id: number;
    title: string;
    categoryName: string | null;
    enrollments: number;
  }>;
  podcasts: VideoChannelAnalytics;
  libraryTalks: VideoChannelAnalytics;
  monthlyRegistrations: Array<{
    month: string;
    count: number;
  }>;
};

export type RawAnalyticsInput = {
  learnerCount: number;
  organizationCount: number;
  enrollmentGroups: Array<{
    status: "IN_PROGRESS" | "COMPLETED";
    _count: { _all: number };
  }>;
  quizAttemptGroups: Array<{
    passed: boolean;
    _count: { _all: number };
  }>;
  usersForFaculty: Array<{ faculty: string | null }>;
  courses: Array<{
    id: number;
    title: string;
    category: { name: string } | null;
    _count: { enrollments: number };
  }>;
  enrollmentsForMonthly: Array<{ enrolledAt: Date }>;
  publishedVideos: Array<{
    id: number;
    title: string;
    youtubeVideoId: string;
    category: string | null;
    channel: "PODCAST" | "LIBRARY_TALK";
  }>;
  youtubeStats: Record<string, { viewCount: string | null }>;
  generatedAt?: string;
};

function parseViewCount(raw: string | null | undefined): number | null {
  if (!raw || !/^\d+$/.test(raw)) return null;
  const parsed = Number(raw);
  return Number.isSafeInteger(parsed) ? parsed : null;
}

function buildVideoChannelAnalytics(
  videos: RawAnalyticsInput["publishedVideos"],
  youtubeStats: RawAnalyticsInput["youtubeStats"],
): VideoChannelAnalytics {
  const mapped: VideoViewItem[] = videos
    .map((video) => ({
      id: video.id,
      title: video.title,
      youtubeVideoId: video.youtubeVideoId,
      category: video.category,
      viewCount: parseViewCount(youtubeStats[video.youtubeVideoId]?.viewCount),
    }))
    .sort((left, right) => {
      if (left.viewCount === null) {
        return right.viewCount === null ? left.id - right.id : 1;
      }
      if (right.viewCount === null) return -1;
      if (left.viewCount === right.viewCount) return left.id - right.id;
      return right.viewCount - left.viewCount;
    });

  const knownViews = mapped.filter(
    (item): item is VideoViewItem & { viewCount: number } =>
      item.viewCount !== null,
  );

  return {
    totalPublished: mapped.length,
    totalViews:
      knownViews.length > 0
        ? knownViews.reduce((sum, item) => sum + item.viewCount, 0)
        : null,
    videos: mapped,
  };
}

export function buildPublicAnalytics(
  input: RawAnalyticsInput,
): PublicAnalyticsResponse {
  const enrollments = input.enrollmentGroups.reduce(
    (acc, group) => {
      acc.total += group._count._all;
      if (group.status === "IN_PROGRESS") acc.inProgress = group._count._all;
      if (group.status === "COMPLETED") acc.completed = group._count._all;
      return acc;
    },
    { total: 0, inProgress: 0, completed: 0 },
  );

  const quizAttempts = input.quizAttemptGroups.reduce(
    (acc, group) => {
      acc.total += group._count._all;
      if (group.passed) acc.passed = group._count._all;
      return acc;
    },
    { total: 0, passed: 0 },
  );

  const facultyMap: Record<string, number> = {};
  for (const user of input.usersForFaculty) {
    const name = user.faculty?.trim() || "ไม่ระบุคณะ";
    facultyMap[name] = (facultyMap[name] || 0) + 1;
  }
  const facultyStats = Object.entries(facultyMap)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "th"));

  const categoryStats = groupCoursesByCategory(
    input.courses.map((course) => ({
      courseId: course.id,
      courseTitle: course.title,
      categoryName: course.category?.name || "ไม่มีหมวดหมู่",
      count: course._count.enrollments,
    })),
  );

  const popularCourses = [...input.courses]
    .sort((a, b) => b._count.enrollments - a._count.enrollments || a.id - b.id)
    .map((course) => ({
      id: course.id,
      title: course.title,
      categoryName: course.category?.name ?? null,
      enrollments: course._count.enrollments,
    }));

  const monthFormat = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Bangkok",
    year: "numeric",
    month: "2-digit",
  });
  const monthlyCounts = new Map<string, number>();
  for (const { enrolledAt } of input.enrollmentsForMonthly) {
    const parts = monthFormat.formatToParts(enrolledAt);
    const year = parts.find((part) => part.type === "year")?.value;
    const month = parts.find((part) => part.type === "month")?.value;
    if (year && month) {
      const key = `${year}-${month}`;
      monthlyCounts.set(key, (monthlyCounts.get(key) ?? 0) + 1);
    }
  }
  const monthlyRegistrations = Array.from(monthlyCounts, ([month, count]) => ({
    month,
    count,
  })).sort((a, b) => a.month.localeCompare(b.month));

  const podcastVideos = input.publishedVideos.filter(
    (v) => v.channel !== "LIBRARY_TALK",
  );
  const libraryTalkVideos = input.publishedVideos.filter(
    (v) => v.channel === "LIBRARY_TALK",
  );

  return {
    generatedAt: input.generatedAt ?? new Date().toISOString(),
    summary: {
      learners: input.learnerCount,
      organizations: input.organizationCount,
      courses: input.courses.length,
      enrollments: {
        ...enrollments,
        completionRate:
          enrollments.total > 0
            ? Math.round((enrollments.completed / enrollments.total) * 1000) / 10
            : 0,
      },
      quizAttempts: {
        ...quizAttempts,
        passRate:
          quizAttempts.total > 0
            ? Math.round((quizAttempts.passed / quizAttempts.total) * 1000) / 10
            : 0,
      },
    },
    facultyStats,
    categoryStats,
    popularCourses,
    podcasts: buildVideoChannelAnalytics(podcastVideos, input.youtubeStats),
    libraryTalks: buildVideoChannelAnalytics(
      libraryTalkVideos,
      input.youtubeStats,
    ),
    monthlyRegistrations,
  };
}

export function isAuthorizedPublicAnalyticsRequest(
  request: Request,
  expectedApiKey = process.env.PUBLIC_ANALYTICS_API_KEY,
): boolean {
  if (!expectedApiKey) return true;

  const headerKey =
    request.headers.get("x-api-key") ??
    request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ??
    "";

  const expectedBuffer = Buffer.from(expectedApiKey);
  const actualBuffer = Buffer.from(headerKey);
  if (expectedBuffer.length !== actualBuffer.length) return false;

  return timingSafeEqual(expectedBuffer, actualBuffer);
}
