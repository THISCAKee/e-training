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
      "เมื่อเรียนครบทุกบทเรียนและผ่านเกณฑ์แบบทดสอบ ดาวน์โหลดเกียรติบัตรรับรองได้ทันที",
    icon: Award,
  },
];

export default function CertificateSteps() {
  return (
    <section
      aria-labelledby="certificate-steps-heading"
      className="bg-[#f5f5f7] pt-8 pb-20 sm:pt-12 sm:pb-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="certificate-steps-heading"
            className="text-lg font-semibold tracking-[-0.015em] text-[#1d1d1f] sm:text-xl"
          >
            ขั้นตอนการใช้งาน{" "}
            <span className="font-normal text-[#6e6e73]">
              · เริ่มต้นง่ายใน 3 ขั้นตอน
            </span>
          </h2>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1d1d1f] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-black"
            >
              <span>เริ่มเรียนเลย</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-[#1d1d1f] shadow-[0_1px_6px_rgba(0,0,0,0.06)] transition-colors hover:bg-[#e8e8ed]"
            >
              เข้าสู่ระบบด้วยบัญชี มมส.
            </Link>
          </div>
        </div>

        <ol className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.step}
                className="flex flex-col rounded-[20px] bg-white p-7 shadow-[2px_4px_12px_rgba(0,0,0,0.06)] transition-all duration-300 hover:shadow-[4px_12px_24px_rgba(0,0,0,0.09)]"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f5f5f7] text-[#1d1d1f]">
                    <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold text-[#86868b] tabular-nums">
                    {item.step}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold tracking-[-0.015em] text-[#1d1d1f]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6e6e73]">
                  {item.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
