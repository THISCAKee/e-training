"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Pencil, Plus, Trash2, ExternalLink, Podcast, Mic } from "lucide-react";
import { youtubeVideoId, type PodcastChannel } from "@/lib/podcasts/input";

type Episode = {
  id: number;
  title: string;
  description: string;
  youtubeVideoId: string;
  category: string | null;
  channel: PodcastChannel;
  order: number;
  isPublished: boolean;
};

type Draft = {
  title: string;
  description: string;
  youtubeUrl: string;
  category: string;
  channel: PodcastChannel;
  order: number;
  isPublished: boolean;
};

const emptyDraft: Draft = {
  title: "",
  description: "",
  youtubeUrl: "",
  category: "",
  channel: "PODCAST",
  order: 0,
  isPublished: false,
};

const inputClass =
  "mt-2 min-h-11 w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-base leading-5 text-slate-900 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15 sm:text-sm";

const CHANNEL_OPTIONS: Array<{
  value: PodcastChannel;
  label: string;
  hint: string;
}> = [
  {
    value: "PODCAST",
    label: "Podcasts",
    hint: "แสดงผลในหน้า /podcasts และส่วน Podcast บนหน้าหลัก",
  },
  {
    value: "LIBRARY_TALK",
    label: "MSU Library Talk",
    hint: "แสดงผลในหน้า /library-talk",
  },
];

async function responseError(response: Response) {
  const data = await response.json().catch(() => null);
  return data?.error || "ไม่สามารถดำเนินการได้ กรุณาลองอีกครั้ง";
}

async function fetchEpisodes(signal?: AbortSignal): Promise<Episode[]> {
  const response = await fetch("/api/admin/podcasts", { cache: "no-store", signal });
  if (!response.ok) throw new Error(await responseError(response));
  return (await response.json()).data;
}

export default function PodcastManagement() {
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [channelFilter, setChannelFilter] = useState<"ALL" | PodcastChannel>("ALL");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const previewId = youtubeVideoId(draft.youtubeUrl);
  const categories = [
    ...new Set(
      episodes
        .map((episode) => episode.category)
        .filter((category): category is string => Boolean(category)),
    ),
  ].sort((a, b) => a.localeCompare(b, "th"));

  const visibleEpisodes =
    channelFilter === "ALL"
      ? episodes
      : episodes.filter((episode) => (episode.channel ?? "PODCAST") === channelFilter);

  const podcastCount = episodes.filter((e) => (e.channel ?? "PODCAST") === "PODCAST").length;
  const libraryTalkCount = episodes.filter((e) => e.channel === "LIBRARY_TALK").length;

  async function loadEpisodes() {
    try {
      setEpisodes(await fetchEpisodes());
    } catch (err) {
      setError(err instanceof Error ? err.message : "ไม่สามารถโหลดรายการวิดีโอได้");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    fetchEpisodes(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setEpisodes(data);
      })
      .catch((err: unknown) => {
        if (!controller.signal.aborted) {
          setError(err instanceof Error ? err.message : "ไม่สามารถโหลดรายการวิดีโอได้");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  function editEpisode(episode?: Episode) {
    setEditingId(episode?.id ?? null);
    setDraft(
      episode
        ? {
            title: episode.title,
            description: episode.description,
            youtubeUrl: `https://www.youtube.com/watch?v=${episode.youtubeVideoId}`,
            category: episode.category ?? "",
            channel: episode.channel ?? "PODCAST",
            order: episode.order,
            isPublished: episode.isPublished,
          }
        : {
            ...emptyDraft,
            channel: channelFilter === "LIBRARY_TALK" ? "LIBRARY_TALK" : "PODCAST",
          },
    );
    setError("");
    setNotice("");
    setShowForm(true);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch(
        editingId ? `/api/admin/podcasts/${editingId}` : "/api/admin/podcasts",
        {
          method: editingId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(draft),
        },
      );
      if (!response.ok) throw new Error(await responseError(response));
      setShowForm(false);
      setEditingId(null);
      setDraft({ ...emptyDraft });
      setNotice("บันทึกข้อมูลวิดีโอเรียบร้อยแล้ว");
      setLoading(true);
      await loadEpisodes();
    } catch (err) {
      setError(err instanceof Error ? err.message : "ไม่สามารถบันทึกได้");
    } finally {
      setBusy(false);
    }
  }

  async function removeEpisode(episode: Episode) {
    if (
      !window.confirm(
        `ต้องการลบรายการ “${episode.title}” หรือไม่? การลบไม่สามารถย้อนกลับได้`,
      )
    ) {
      return;
    }
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch(`/api/admin/podcasts/${episode.id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error(await responseError(response));
      if (editingId === episode.id) setShowForm(false);
      setNotice("ลบรายการเรียบร้อยแล้ว");
      setLoading(true);
      await loadEpisodes();
    } catch (err) {
      setError(err instanceof Error ? err.message : "ไม่สามารถลบได้");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-w-0 space-y-4 sm:space-y-6">
      <div className="flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-6 text-slate-500">
          เพิ่มวิดีโอจาก YouTube เลือกช่องทางแสดงผล (Podcasts หรือ MSU Library Talk) และกำหนดสถานะเผยแพร่
        </p>
        <div className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap sm:gap-3">
          <a
            href="/podcasts"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700"
          >
            ดูหน้า Podcast <ExternalLink size={15} />
          </a>
          <a
            href="/library-talk"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700"
          >
            ดูหน้า Library Talk <ExternalLink size={15} />
          </a>
          <button
            type="button"
            disabled={busy}
            onClick={() => editEpisode()}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-50"
          >
            <Plus size={17} /> เพิ่มวิดีโอ
          </button>
        </div>
      </div>

      {/* Channel Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setChannelFilter("ALL")}
          className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
            channelFilter === "ALL"
              ? "bg-slate-900 text-white"
              : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
          }`}
        >
          ทั้งหมด ({episodes.length})
        </button>
        <button
          type="button"
          onClick={() => setChannelFilter("PODCAST")}
          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
            channelFilter === "PODCAST"
              ? "bg-teal-700 text-white"
              : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
          }`}
        >
          <Podcast size={13} aria-hidden="true" />
          Podcasts ({podcastCount})
        </button>
        <button
          type="button"
          onClick={() => setChannelFilter("LIBRARY_TALK")}
          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
            channelFilter === "LIBRARY_TALK"
              ? "bg-amber-600 text-white"
              : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
          }`}
        >
          <Mic size={13} aria-hidden="true" />
          MSU Library Talk ({libraryTalkCount})
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700"
        >
          {error}{" "}
          <button
            type="button"
            disabled={busy || loading}
            onClick={() => {
              setError("");
              setLoading(true);
              void loadEpisodes();
            }}
            className="mt-1 inline-block min-h-11 py-2 font-semibold underline disabled:opacity-50 sm:mt-0 sm:ml-2"
          >
            โหลดรายการใหม่
          </button>
        </div>
      )}
      {notice && (
        <p
          role="status"
          className="rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm text-teal-800"
        >
          {notice}
        </p>
      )}

      {showForm && (
        <form
          onSubmit={submit}
          className="min-w-0 rounded-2xl border border-slate-200 bg-white px-4 py-5 shadow-sm sm:p-7"
        >
          <h2 className="mb-5 text-xl font-bold text-slate-900 sm:mb-6">
            {editingId ? "แก้ไขรายการวิดีโอ" : "เพิ่มรายการวิดีโอใหม่"}
          </h2>
          <fieldset disabled={busy} className="min-w-0 space-y-4 disabled:opacity-60 sm:space-y-5">
            {/* Channel Selector */}
            <div>
              <span className="block text-sm font-semibold text-slate-700">
                ช่องทางแสดงผล <span className="text-red-600">*</span>
              </span>
              <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {CHANNEL_OPTIONS.map((option) => {
                  const selected = draft.channel === option.value;
                  const Icon = option.value === "LIBRARY_TALK" ? Mic : Podcast;
                  return (
                    <label
                      key={option.value}
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                        selected
                          ? "border-teal-600 bg-teal-50/60 ring-2 ring-teal-600/15"
                          : "border-slate-200 bg-white hover:border-slate-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="podcast-channel"
                        value={option.value}
                        checked={selected}
                        onChange={() => setDraft({ ...draft, channel: option.value })}
                        className="mt-1 h-4 w-4 accent-teal-700"
                      />
                      <div className="min-w-0">
                        <span className="flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                          <Icon size={15} className="text-teal-700" aria-hidden="true" />
                          {option.label}
                        </span>
                        <span className="mt-0.5 block text-xs text-slate-500">
                          {option.hint}
                        </span>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="podcast-title" className="block text-sm font-semibold text-slate-700">
                ชื่อตอน <span className="text-red-600">*</span>
              </label>
              <input
                id="podcast-title"
                required
                maxLength={255}
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="podcast-description" className="block text-sm font-semibold text-slate-700">
                รายละเอียด
              </label>
              <textarea
                id="podcast-description"
                rows={4}
                maxLength={10000}
                value={draft.description}
                onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                className={`${inputClass} min-h-32 resize-y`}
              />
            </div>

            <div>
              <label htmlFor="podcast-url" className="block text-sm font-semibold text-slate-700">
                ลิงก์วิดีโอ YouTube <span className="text-red-600">*</span>
              </label>
              <input
                id="podcast-url"
                required
                type="url"
                aria-describedby="podcast-url-hint"
                placeholder="https://www.youtube.com/watch?v=..."
                value={draft.youtubeUrl}
                onChange={(e) => setDraft({ ...draft, youtubeUrl: e.target.value })}
                className={inputClass}
              />
              <p id="podcast-url-hint" className="mt-2 text-xs text-slate-500">
                รองรับลิงก์ YouTube แบบปกติ, youtu.be, Shorts และ Live
              </p>
            </div>

            <div>
              <label htmlFor="podcast-category" className="block text-sm font-semibold text-slate-700">
                หมวดหมู่
              </label>
              <input
                id="podcast-category"
                list="podcast-category-options"
                maxLength={100}
                aria-describedby="podcast-category-hint"
                placeholder="เช่น AI กับการเรียนรู้"
                value={draft.category}
                onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                className={inputClass}
              />
              <datalist id="podcast-category-options">
                {categories.map((category) => (
                  <option key={category} value={category} />
                ))}
              </datalist>
              <p id="podcast-category-hint" className="mt-2 text-xs text-slate-500">
                เลือกหมวดหมู่เดิมหรือพิมพ์ชื่อใหม่ เว้นว่างได้หากไม่ต้องการจัดหมวดหมู่
              </p>
            </div>

            {previewId && (
              <div className="aspect-video w-full overflow-hidden rounded-xl bg-slate-950 sm:max-w-xl">
                <iframe
                  key={previewId}
                  src={`https://www.youtube-nocookie.com/embed/${previewId}`}
                  title="ตัวอย่างวิดีโอ"
                  className="h-full w-full border-0"
                  allow="encrypted-media; picture-in-picture"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            )}

            <div className="grid items-start gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="podcast-order" className="block text-sm font-semibold text-slate-700">
                  ลำดับแสดงผล
                </label>
                <input
                  id="podcast-order"
                  required
                  type="number"
                  min={0}
                  max={2147483647}
                  step={1}
                  value={Number.isNaN(draft.order) ? "" : draft.order}
                  onChange={(e) => setDraft({ ...draft, order: e.target.valueAsNumber })}
                  className={inputClass}
                />
                <p className="mt-2 text-xs text-slate-500">
                  เลขน้อยแสดงก่อน หากเท่ากัน ตอนที่เพิ่มล่าสุดจะแสดงก่อน
                </p>
              </div>
              <div>
                <label htmlFor="podcast-published" className="block text-sm font-semibold text-slate-700">
                  สถานะการเผยแพร่
                </label>
                <label
                  htmlFor="podcast-published"
                  className="mt-2 flex min-h-11 cursor-pointer items-center gap-3 py-2 text-sm font-semibold text-slate-700"
                >
                  <input
                    id="podcast-published"
                    type="checkbox"
                    checked={draft.isPublished}
                    onChange={(e) => setDraft({ ...draft, isPublished: e.target.checked })}
                    className="h-5 w-5 shrink-0 accent-teal-700"
                  />
                  <span>
                    เผยแพร่บนหน้า{" "}
                    {draft.channel === "LIBRARY_TALK" ? "MSU Library Talk" : "Podcast"}
                  </span>
                </label>
                <p className="mt-2 text-xs text-slate-500">
                  หากยังไม่เผยแพร่ รายการจะถูกบันทึกเป็นฉบับร่าง
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:gap-3 sm:pt-5">
              <button
                type="submit"
                className="min-h-11 w-full rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 sm:w-auto"
              >
                {busy ? "กำลังบันทึก..." : "บันทึกข้อมูล"}
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="min-h-11 w-full rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 sm:w-auto"
              >
                ยกเลิก
              </button>
            </div>
          </fieldset>
        </form>
      )}

      {loading ? (
        <p role="status" className="py-12 text-center text-slate-500">
          กำลังโหลดรายการวิดีโอ...
        </p>
      ) : !error && !visibleEpisodes.length ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <Podcast size={36} className="mx-auto mb-4 text-teal-700" />
          <h2 className="font-semibold text-slate-900">
            {channelFilter === "LIBRARY_TALK"
              ? "ยังไม่มีวิดีโอใน MSU Library Talk"
              : "ยังไม่มีวิดีโอในรายการนี้"}
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            กด “เพิ่มวิดีโอ” เพื่อเริ่มเพิ่มวิดีโอตอนแรก
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {visibleEpisodes.map((episode) => {
            const isLibraryTalk = episode.channel === "LIBRARY_TALK";
            return (
              <li
                key={episode.id}
                className="flex min-w-0 flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:p-5"
              >
                <div className="min-w-0">
                  <div className="mb-2 flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-semibold ${
                        isLibraryTalk
                          ? "bg-amber-100 text-amber-800"
                          : "bg-blue-50 text-blue-800"
                      }`}
                    >
                      {isLibraryTalk ? (
                        <>
                          <Mic size={12} aria-hidden="true" />
                          MSU Library Talk
                        </>
                      ) : (
                        <>
                          <Podcast size={12} aria-hidden="true" />
                          Podcasts
                        </>
                      )}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-600">
                      ลำดับ {episode.order}
                    </span>
                    {episode.category && (
                      <span className="rounded-full border border-slate-200 px-2.5 py-1 text-slate-600">
                        {episode.category}
                      </span>
                    )}
                    <span
                      className={`rounded-full px-2.5 py-1 font-semibold ${
                        episode.isPublished
                          ? "bg-teal-50 text-teal-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {episode.isPublished ? "เผยแพร่แล้ว" : "ฉบับร่าง"}
                    </span>
                  </div>
                  <h3 className="break-words font-semibold text-slate-900">
                    {episode.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-sm text-slate-500">
                    {episode.description}
                  </p>
                </div>
                <div className="flex w-full shrink-0 items-center gap-2 sm:w-auto">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => editEpisode(episode)}
                    aria-label={`แก้ไข ${episode.title}`}
                    className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50 sm:flex-none"
                  >
                    <Pencil size={15} /> แก้ไข
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void removeEpisode(episode)}
                    aria-label={`ลบ ${episode.title}`}
                    className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-red-100 px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50 sm:flex-none"
                  >
                    <Trash2 size={15} /> ลบ
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
