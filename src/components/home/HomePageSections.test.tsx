import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import HeroCarousel from "@/components/HeroCarousel";
import HomeModes from "@/components/HomeModes";
import CourseCard from "@/components/CourseCard";
import FeaturedCoursesSection from "./FeaturedCoursesSection";
import PodcastHighlights from "./PodcastHighlights";
import MediaShowcase from "./MediaShowcase";
import PortalTopBar from "./PortalTopBar";
import CertificateSteps from "./CertificateSteps";

const sampleCourses = [
  {
    id: 1,
    title: "Generative AI สำหรับงานวิจัย",
    description: "ประยุกต์ใช้ AI เพื่อการสืบค้นและวิเคราะห์ข้อมูลอย่างเป็นระบบ",
    imageUrl: "/bg-hero.jpg",
    category: { name: "AI For Research" },
    _count: { lessons: 5 },
    lessons: [{ duration: 600 }, { duration: 1200 }],
  },
  {
    id: 2,
    title: "AI เพื่อการออกแบบสื่อสร้างสรรค์",
    description: "สร้างภาพและงานกราฟิกด้วยเครื่องมือ AI ยุคใหม่",
    imageUrl: null,
    category: { name: "AI For Creative" },
    _count: { lessons: 3 },
    lessons: [{ duration: 900 }],
  },
];

describe("Homepage redesigned sections", () => {
  it("renders HeroCarousel with slides, quick search, and live stats bar", () => {
    const html = renderToStaticMarkup(
      <HeroCarousel
        slides={[
          {
            id: 101,
            title: "อบรม AI เพื่ออนาคต มมส.",
            subtitle: "เรียนฟรีออนไลน์พร้อมเกียรติบัตร",
            imageUrl: "/bg-hero.jpg",
            linkUrl: "/courses/1",
          },
          {
            id: 102,
            title: "MSU AI Podcast ซีซั่นใหม่",
            subtitle: "ฟังสาระ AI ได้ทุกที่",
            imageUrl: "/bg-hero.jpg",
            linkUrl: "/podcasts",
          },
        ]}
        stats={{ courseCount: 14, learnerCount: 420, certificateCount: 195 }}
      />
    );

    expect(html).toContain("อบรม AI เพื่ออนาคต มมส.");
    expect(html).toContain("ค้นหาหลักสูตร");
    expect(html).toContain('role="tablist"');
    expect(html).toContain("420");
    expect(html).toContain("195");
  });

  it("renders HeroCarousel fallback slide when slides array is empty", () => {
    const html = renderToStaticMarkup(
      <HeroCarousel
        slides={[]}
        stats={{ courseCount: 0, learnerCount: 0, certificateCount: 0 }}
      />
    );

    expect(html).toContain("ยกระดับทักษะ AI และดิจิทัล");
    expect(html).not.toContain('role="tablist"');
  });

  it("renders HomeModes 4-pillar hub", () => {
    const html = renderToStaticMarkup(
      <HomeModes courseCount={12} podcastCount={8} libraryTalkCount={5} />
    );

    expect(html).toContain("คอร์ส AI-Training");
    expect(html).toContain("MSU Library Talk");
    expect(html).toContain("Void Podcast");
    expect(html).toContain("E-Learning");
    expect(html).toContain("8 ตอน");
    expect(html).toContain("5 ตอน");
  });

  it("renders CourseCard with category badge, lesson count, and formatted duration", () => {
    const html = renderToStaticMarkup(<CourseCard course={sampleCourses[0]} />);

    expect(html).toContain("AI For Research");
    expect(html).toContain("5 บทเรียน");
    expect(html).toContain("30 นาที");
    expect(html).toContain("เข้าเรียนหลักสูตร");
  });

  it("renders FeaturedCoursesSection with category filter pills and filtered courses", () => {
    const html = renderToStaticMarkup(
      <FeaturedCoursesSection
        courses={sampleCourses}
        categories={[
          { id: 1, name: "AI For Research", courseCount: 1 },
          { id: 2, name: "AI For Creative", courseCount: 1 },
        ]}
        searchQuery="วิจัย"
        onSearchChange={() => {}}
        selectedCategory="ALL"
        onSelectCategory={() => {}}
      />
    );

    expect(html).toContain("Generative AI สำหรับงานวิจัย");
    expect(html).not.toContain("AI เพื่อการออกแบบสื่อสร้างสรรค์");
    expect(html).toContain("ทั้งหมด (2)");
  });

  it("renders PodcastHighlights and CertificateSteps", () => {
    const podcastHtml = renderToStaticMarkup(
      <PodcastHighlights
        podcasts={[
          {
            id: 7,
            title: "AI กับการเรียนรู้ยุคใหม่",
            description: "แนวทางการประยุกต์ใช้ในมหาวิทยาลัย",
            youtubeVideoId: "dQw4w9WgXcQ",
            category: "AI Talk",
          },
        ]}
      />
    );
    const mediaHtml = renderToStaticMarkup(
      <MediaShowcase
        libraryTalks={[
          {
            id: 9,
            title: "MSU Library Talk EP.1",
            description: "เวทีเสวนาห้องสมุด",
            youtubeVideoId: "abcdefghijk",
            category: "Talk",
          },
        ]}
        libraryTalkCount={1}
        podcasts={[
          {
            id: 7,
            title: "AI กับการเรียนรู้ยุคใหม่",
            description: "แนวทางการประยุกต์ใช้ในมหาวิทยาลัย",
            youtubeVideoId: "dQw4w9WgXcQ",
            category: "AI Talk",
          },
        ]}
        podcastCount={1}
      />
    );
    const stepsHtml = renderToStaticMarkup(<CertificateSteps />);

    expect(podcastHtml).toContain("AI กับการเรียนรู้ยุคใหม่");
    expect(podcastHtml).toContain("AI Talk");
    expect(mediaHtml).toContain("MSU Library Talk EP.1");
    expect(mediaHtml).toContain("Void Podcast");
    expect(mediaHtml).toContain("เข้าสู่ระบบ E-Learning");
    expect(stepsHtml).toContain("ขั้นตอนการใช้งาน");
    expect(stepsHtml).toContain("ลงทะเบียนเรียน");
    expect(stepsHtml).toContain("เรียนและทำแบบทดสอบ");
    expect(stepsHtml).toContain("รับเกียรติบัตรดิจิทัล");
  });

  it("renders compact PortalTopBar with hero heading and optional announcement without stats or search", () => {
    const html = renderToStaticMarkup(
      <PortalTopBar
        slides={[
          {
            id: 1,
            title: "ประกาศเปิดคอร์ส AI รุ่นใหม่",
            subtitle: "ลงทะเบียนได้แล้ววันนี้",
            imageUrl: "/bg-hero.jpg",
            linkUrl: "/courses",
          },
        ]}
      />
    );

    expect(html).toContain("Smartlearning");
    expect(html).toContain("ประกาศเปิดคอร์ส AI รุ่นใหม่");
    expect(html).not.toContain('role="search"');
  });
});
