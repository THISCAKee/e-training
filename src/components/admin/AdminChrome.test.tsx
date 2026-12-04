import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { AdminBrand, AdminProfile } from "./AdminChrome";

const adminPageSource = readFileSync(
  new URL("../../app/(main)/admin/page.tsx", import.meta.url),
  "utf8",
);

describe("admin chrome", () => {
  it("links the admin brand back to the home page", () => {
    const markup = renderToStaticMarkup(<AdminBrand />);

    expect(markup).toContain('href="/"');
    expect(markup).toContain("logo_etraining.png");
    expect(markup).toContain('alt="MSU AI-Training"');
    expect(markup).toContain('aria-label="กลับหน้าหลัก MSU AI-Training"');
    expect(markup).toContain("DASHBOARD");
    expect(markup).toContain("MSU Smart Learning");
  });

  it("keeps the administrator identity available on small screens", () => {
    const markup = renderToStaticMarkup(<AdminProfile displayName="Admin" isOrgAdmin />);
    expect(markup).toContain("Organization Admin");
    expect(markup).not.toContain("hidden min-w-0 text-right sm:block");
  });

  it("renders a readable profile identity", () => {
    const markup = renderToStaticMarkup(
      <AdminProfile displayName="Admin" isOrgAdmin={false} />,
    );

    expect(markup).toContain('aria-label="รูปประจำตัว Admin"');
    expect(markup).toContain("<svg");
    expect(markup).toContain(">Admin<");
    expect(markup).toContain("Administrator");
    expect(markup).not.toContain("displayName.slice");
  });

  it("uses the image-backed brand in the admin page", () => {
    expect(adminPageSource).toContain(
      'import { AdminBrand, AdminProfile } from "@/components/admin/AdminChrome";',
    );
  });
});
