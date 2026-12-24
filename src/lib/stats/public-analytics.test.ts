import { describe, expect, it } from "vitest";
import {
  buildPublicAnalytics,
  isAuthorizedPublicAnalyticsRequest,
} from "./public-analytics";

describe("buildPublicAnalytics", () => {
  it("aggregates learners, enrollments, quiz pass rate, faculties, categories, popular courses, podcasts, library talks, and monthly registrations", () => {
    const result = buildPublicAnalytics({
      generatedAt: "2026-12-24T08:00:00.000Z",
      learnerCount: 150,
      organizationCount: 12,
      enrollmentGroups: [
        { status: "IN_PROGRESS", _count: { _all: 40 } },
        { status: "COMPLETED", _count: { _all: 60 } },
      ],
      quizAttemptGroups: [
        { passed: true, _count: { _all: 80 } },
        { passed: false, _count: { _all: 20 } },
      ],
      usersForFaculty: [
        { faculty: "คณะวิทยาการสารสนเทศ" },
        { faculty: "คณะวิทยาการสารสนเทศ" },
        { faculty: "คณะวิทยาศาสตร์" },
        { faculty: null },
      ],
      courses: [
        {
          id: 1,
          title: "AI For Research",
          category: { name: "AI For Research" },
          _count: { enrollments: 70 },
        },
        {
          id: 2,
          title: "AI For Creative",
          category: { name: "AI For Creative" },
          _count: { enrollments: 30 },
        },
      ],
      enrollmentsForMonthly: [
        { enrolledAt: new Date("2026-11-10T05:00:00.000Z") },
        { enrolledAt: new Date("2026-11-20T05:00:00.000Z") },
        { enrolledAt: new Date("2026-12-01T05:00:00.000Z") },
      ],
      publishedVideos: [
        {
          id: 10,
          title: "Podcast EP.1",
          youtubeVideoId: "aaaaaaaaaaa",
          category: "AI",
          channel: "PODCAST",
        },
        {
          id: 11,
          title: "Library Talk EP.1",
          youtubeVideoId: "bbbbbbbbbbb",
          category: "Talk",
          channel: "LIBRARY_TALK",
        },
        {
          id: 12,
          title: "Library Talk EP.2",
          youtubeVideoId: "ccccccccccc",
          category: "Talk",
          channel: "LIBRARY_TALK",
        },
      ],
      youtubeStats: {
        aaaaaaaaaaa: { viewCount: "500" },
        bbbbbbbbbbb: { viewCount: "300" },
        ccccccccccc: { viewCount: "1200" },
      },
    });

    expect(result.summary).toEqual({
      learners: 150,
      organizations: 12,
      courses: 2,
      enrollments: {
        total: 100,
        inProgress: 40,
        completed: 60,
        completionRate: 60,
      },
      quizAttempts: {
        total: 100,
        passed: 80,
        passRate: 80,
      },
    });

    expect(result.facultyStats).toEqual([
      { name: "คณะวิทยาการสารสนเทศ", count: 2 },
      { name: "คณะวิทยาศาสตร์", count: 1 },
      { name: "ไม่ระบุคณะ", count: 1 },
    ]);

    expect(result.popularCourses[0]).toEqual({
      id: 1,
      title: "AI For Research",
      categoryName: "AI For Research",
      enrollments: 70,
    });

    expect(result.categoryStats).toHaveLength(2);
    expect(result.podcasts).toEqual({
      totalPublished: 1,
      totalViews: 500,
      videos: [
        {
          id: 10,
          title: "Podcast EP.1",
          youtubeVideoId: "aaaaaaaaaaa",
          category: "AI",
          viewCount: 500,
        },
      ],
    });
    expect(result.libraryTalks.totalPublished).toBe(2);
    expect(result.libraryTalks.totalViews).toBe(1500);
    expect(result.libraryTalks.videos[0].id).toBe(12);
    expect(result.monthlyRegistrations).toEqual([
      { month: "2026-11", count: 2 },
      { month: "2026-12", count: 1 },
    ]);
  });
});

describe("isAuthorizedPublicAnalyticsRequest", () => {
  it("allows requests when no API key is configured", () => {
    const req = new Request("http://localhost/api/public/analytics");
    expect(isAuthorizedPublicAnalyticsRequest(req, "")).toBe(true);
  });

  it("requires matching x-api-key or Bearer token when API key is configured", () => {
    const missing = new Request("http://localhost/api/public/analytics");
    const wrong = new Request("http://localhost/api/public/analytics", {
      headers: { "x-api-key": "wrong" },
    });
    const validHeader = new Request("http://localhost/api/public/analytics", {
      headers: { "x-api-key": "secret-123" },
    });
    const validBearer = new Request("http://localhost/api/public/analytics", {
      headers: { Authorization: "Bearer secret-123" },
    });

    expect(isAuthorizedPublicAnalyticsRequest(missing, "secret-123")).toBe(false);
    expect(isAuthorizedPublicAnalyticsRequest(wrong, "secret-123")).toBe(false);
    expect(isAuthorizedPublicAnalyticsRequest(validHeader, "secret-123")).toBe(true);
    expect(isAuthorizedPublicAnalyticsRequest(validBearer, "secret-123")).toBe(true);
  });
});
