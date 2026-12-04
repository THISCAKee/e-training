import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { CertificateOverview, PodcastAnalytics } from "./AdminStats";

describe("dashboard analytics", () => {
  it("reports unique learner completion without claiming certificates were issued", () => {
    const html = renderToStaticMarkup(<CertificateOverview certificates={[{ name: "ได้รับใบประกาศ", count: 2 }, { name: "ยังไม่ได้รับใบประกาศ", count: 1 }]} />);
    expect(html).toContain("เรียนสำเร็จอย่างน้อยหนึ่งหลักสูตร");
    expect(html).toContain("66.7%");
    expect(html).not.toContain("ได้รับใบประกาศ");
  });

  it("does not represent missing YouTube views as zero", () => {
    const html = renderToStaticMarkup(<PodcastAnalytics videos={[{ id: 1, title: "Podcast", isPublished: false, viewCount: null }]} counts={{ total: 1, published: 0 }} />);
    expect(html).toContain("ไม่พบข้อมูล");
    expect(html).toContain("ฉบับร่าง");
  });
});
