import Link from "next/link";
import { ArrowLeft, Headphones, Mic } from "lucide-react";

export const metadata = {
  title: "MSU Library Talk | MSU SMARTLEARNING",
  description:
    "เวทีเสวนาและแลกเปลี่ยนเรียนรู้จากสำนักวิทยบริการ มหาวิทยาลัยมหาสารคาม",
};

export default function LibraryTalkPage() {
  return (
    <div className="min-h-[70vh] bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-6">
        <div className="rounded-[24px] border border-slate-200/80 bg-white p-8 shadow-xs sm:p-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3.5 py-1.5 text-xs font-semibold text-amber-700">
            <Mic size={14} aria-hidden="true" />
            <span>สำนักวิทยบริการ มหาวิทยาลัยมหาสารคาม</span>
          </div>

          <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            MSU Library Talk
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
            เวทีเสวนา แลกเปลี่ยนมุมมอง และองค์ความรู้ร่วมกับวิทยากรและเครือข่ายห้องสมุด
            เนื้อหาและรายการย้อนหลังกำลังอยู่ระหว่างการเตรียมเผยแพร่เร็ว ๆ นี้
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/podcasts"
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
            >
              <Headphones size={16} aria-hidden="true" />
              <span>รับฟัง Podcast ระหว่างรอ</span>
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>กลับหน้าหลัก</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
