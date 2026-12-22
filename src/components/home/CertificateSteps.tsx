import Link from "next/link";
import { ArrowRight, Award, CheckCircle2, UserPlus } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "ลงทะเบียนเรียน",
    description:
      "เข้าสู่ระบบด้วยบัญชี MSU Google หรือบัญชีผู้เรียน แล้วเลือกหลักสูตรที่สนใจเพื่อเริ่มเรียนได้ฟรี",
    icon: UserPlus,
  },
  {
    step: "02",
    title: "เรียนและทำแบบทดสอบ",
    description:
      "รับชมวิดีโอบทเรียนตามเวลาที่สะดวก พร้อมบันทึกความคืบหน้าอัตโนมัติและทำแบบทดสอบวัดผลท้ายบท",
    icon: CheckCircle2,
  },
  {
    step: "03",
    title: "รับเกียรติบัตรดิจิทัล",
    description:
      "เมื่อเรียนครบทุกบทเรียนและผ่านเกณฑ์แบบทดสอบ ดาวน์โหลดเกียรติบัตรรับรอง ได้ทันที",
    icon: Award,
  },
];

export default function CertificateSteps() {
  return (
    <section
      aria-labelledby="certificate-steps-heading"
      className="border-t border-slate-200/80 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="certificate-steps-heading"
            className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            ขั้นตอนการใช้งาน
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            เรียนรู้ได้ทุกที่ ทุกเวลา พร้อมระบบออกเกียรติบัตรอัตโนมัติเมื่อผ่านเงื่อนไขของหลักสูตร
          </p>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.step}
                className="relative flex flex-col rounded-[20px] border border-slate-200/80 bg-slate-50/70 p-7 transition-colors hover:border-amber-300 hover:bg-white"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-amber-400">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="text-2xl font-bold tracking-tight text-slate-200 tabular-nums">
                    {item.step}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </li>
            );
          })}
        </ol>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-xs transition-colors hover:bg-amber-400"
          >
            <span>เริ่มเรียนเลย</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-900 hover:bg-slate-50"
          >
            เข้าสู่ระบบด้วยบัญชี มมส.
          </Link>
        </div>
      </div>
    </section>
  );
}
