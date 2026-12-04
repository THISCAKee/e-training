"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";

type Mode = "registrations" | "certificates" | "reports";
type Enrollment = {
  enrolledAt: string;
  status: "IN_PROGRESS" | "COMPLETED";
  user: { id: number; name: string | null };
};
type CoursePage = {
  data: { id: number; title: string; enrollments: Enrollment[] }[];
  totalPages: number;
};
const dateFormatter = new Intl.DateTimeFormat("th-TH", { dateStyle: "medium", timeZone: "Asia/Bangkok" });
const inputClass = "min-h-10 min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm";

function csvCell(value: string) {
  const safe = /^[\s]*[=+@-]|^[\t\r\n]/.test(value) ? "'" + value : value;
  return '"' + safe.replaceAll('"', '""') + '"';
}

export default function TrainingWorkspace({ mode }: { mode: Mode }) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selection, setSelection] = useState<number>();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [result, setResult] = useState<{ key: string; data?: CoursePage }>();
  const query = new URLSearchParams({ search, page: String(page), pageSize: "10" }).toString();

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const prefix = window.location.pathname.startsWith("/etraining/") ? "/etraining" : "";
        const response = await fetch(`${prefix}/api/admin/courses?${query}`, { signal: controller.signal });
        if (!response.ok) throw new Error("Course list unavailable");
        const data: CoursePage = await response.json();
        if (!controller.signal.aborted) setResult({ key: query, data });
      } catch {
        if (!controller.signal.aborted) setResult({ key: query });
      }
    }, 200);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const courses = result?.key === query ? result.data : undefined;
  const course = courses?.data.find((item) => item.id === selection);
  const rows = (course?.enrollments ?? []).filter((row) => {
    if (mode === "certificates") return row.status === "COMPLETED";
    if (mode !== "reports") return true;
    const date = Date.parse(row.enrolledAt);
    return (!from || date >= Date.parse(`${from}T00:00:00+07:00`)) &&
      (!to || date <= Date.parse(`${to}T23:59:59.999+07:00`));
  });
  const completed = rows.filter((row) => row.status === "COMPLETED").length;

  function exportReport() {
    if (!course) return;
    const body = [
      ["หลักสูตร", "ตั้งแต่", "ถึง", "การลงทะเบียน", "เรียนสำเร็จ"],
      [course.title, from, to, String(rows.length), String(completed)],
    ].map((row) => row.map(csvCell).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob(["\uFEFF", body], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `course-${course.id}-report.csv`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <section className="admin-glass-card space-y-5 rounded-2xl border p-4 sm:p-6">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1 text-sm">ค้นหาหลักสูตร
          <input className={inputClass} value={search} onChange={(event) => {
            setSearch(event.target.value);
            setPage(1);
            setSelection(undefined);
          }} />
        </label>
        <label className="grid gap-1 text-sm">หลักสูตร
          <select className={inputClass} value={course?.id ?? ""} onChange={(event) => setSelection(Number(event.target.value))}>
            <option value="">เลือกหลักสูตร</option>
            {courses?.data.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
          </select>
        </label>
      </div>
      {result?.key !== query && <p role="status">กำลังโหลดหลักสูตร…</p>}
      {result?.key === query && !courses && <p role="alert">โหลดหลักสูตรไม่สำเร็จ กรุณาลองค้นหาอีกครั้ง</p>}
      {courses && courses.data.length === 0 && <p>ไม่พบหลักสูตร</p>}
      {courses && courses.totalPages > 1 && (
        <div className="flex items-center gap-3 text-sm">
          <button className={inputClass} disabled={page <= 1} onClick={() => setPage(page - 1)}>ก่อนหน้า</button>
          <span>{page} / {courses.totalPages}</span>
          <button className={inputClass} disabled={page >= courses.totalPages} onClick={() => setPage(page + 1)}>ถัดไป</button>
        </div>
      )}
      {mode === "registrations" && <p className="rounded-xl bg-amber-50 p-3 text-sm">การเช็คชื่อและ QR ยังไม่พร้อมใช้งาน ระบบมีข้อมูลสถานะการเรียนของผู้ลงทะเบียน</p>}
      {mode === "certificates" && <p className="rounded-xl bg-amber-50 p-3 text-sm">รายชื่อนี้อ้างอิงสถานะเรียนสำเร็จ การดูตัวอย่างแทนผู้เรียนและอนุมัติแบบกลุ่มยังไม่พร้อมใช้งาน</p>}
      {mode === "reports" ? (
        <>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="grid gap-1 text-sm">วันที่ลงทะเบียนตั้งแต่<input type="date" className={inputClass} value={from} max={to || undefined} onChange={(event) => setFrom(event.target.value)} /></label>
            <label className="grid gap-1 text-sm">ถึง<input type="date" className={inputClass} value={to} min={from || undefined} onChange={(event) => setTo(event.target.value)} /></label>
          </div>
          <p className="text-sm text-slate-500">รายงานตามหลักสูตรและวันที่ลงทะเบียน การกรองตามคณะยังไม่พร้อมใช้งาน</p>
          {course && <p className="text-sm">ลงทะเบียน {rows.length.toLocaleString("th-TH")} ครั้ง · เรียนสำเร็จ {completed.toLocaleString("th-TH")} ครั้ง</p>}
          <button type="button" disabled={!course || Boolean(from && to && from > to)} onClick={exportReport} className="inline-flex items-center gap-2 rounded-xl bg-[#EAB308] px-4 py-2 text-sm font-semibold disabled:opacity-50"><Download size={16} /> ส่งออก CSV</button>
        </>
      ) : course && (
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50"><tr><th className="p-3">ผู้ลงทะเบียน</th><th className="p-3">วันที่ลงทะเบียน</th><th className="p-3">สถานะการเรียน</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((row) => (
                <tr key={row.user.id}><td className="p-3 [overflow-wrap:anywhere]">{row.user.name ?? "ไม่ระบุชื่อ"}</td><td className="p-3">{dateFormatter.format(new Date(row.enrolledAt))}</td><td className="p-3"><span className="rounded-full bg-slate-100 px-2 py-1">{row.status === "COMPLETED" ? "เรียนสำเร็จ" : "กำลังเรียน"}</span></td></tr>
              ))}
              {rows.length === 0 && <tr><td colSpan={3} className="p-6 text-center text-slate-500">ไม่มีรายการในหลักสูตรนี้</td></tr>}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
