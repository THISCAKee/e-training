import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";
const { findMany } = vi.hoisted(() => ({ findMany: vi.fn() }));
vi.mock("@/lib/prisma", () => ({ default: { podcast: { findMany } } }));
import PodcastsPage from "../../app/(main)/podcasts/page";

it("requests only published episodes in display order and adapts database IDs for the player", async () => {
  findMany.mockResolvedValue([{ id: 7, title: "ตอนเผยแพร่", description: "รายละเอียด", youtubeVideoId: "abcdefghijk", category: "AI" }]);
  const html = renderToStaticMarkup(await PodcastsPage());
  expect(findMany).toHaveBeenCalledWith({
    where: { isPublished: true, channel: "PODCAST" },
    orderBy: [{ order: "asc" }, { id: "desc" }],
    select: { id: true, title: true, description: true, youtubeVideoId: true, category: true },
  });
  expect(html).toContain("https://i.ytimg.com/vi/abcdefghijk/hqdefault.jpg");
  expect(html).toContain("ตอนเผยแพร่");
});
