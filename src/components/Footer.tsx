// src/components/Footer.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Globe, MapPin } from "lucide-react";

export default function Footer() {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & University Logos */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-4">
              <span className="flex items-center gap-3 rounded-xl bg-white/95 px-3 py-2">
                <Image
                  src="/logo02.png"
                  alt="ตรามหาวิทยาลัยมหาสารคาม"
                  width={70}
                  height={99}
                  className="h-auto w-8 shrink-0"
                />
                <Image
                  src="/logo01.png"
                  alt="ตราสัญลักษณ์สำนักวิทยบริการ"
                  width={100}
                  height={125}
                  className="h-auto w-10 shrink-0"
                />
              </span>
              <div>
                <strong className="block text-base font-bold tracking-tight text-white">
                  MSU SMARTLEARNING
                </strong>

              </div>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              แพลตฟอร์มพัฒนาทักษะ AI และความรู้ดิจิทัลสำหรับนิสิต บุคลากร
              และบุคคลทั่วไป โดยสำนักวิทยบริการ มหาวิทยาลัยมหาสารคาม
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-amber-400 uppercase">
              เมนูหลัก
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/courses" className="transition-colors hover:text-white">
                  หลักสูตรทั้งหมด
                </Link>
              </li>
              <li>
                <Link href="/podcasts" className="transition-colors hover:text-white">
                  คลัง Podcast
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="transition-colors hover:text-white">
                  แดชบอร์ดผู้เรียน
                </Link>
              </li>
              <li>
                <Link href="/stats" className="transition-colors hover:text-white">
                  ข้อมูลและสถิติ
                </Link>
              </li>
            </ul>
          </div>

          {/* Learning Categories */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-amber-400 uppercase">
              หมวดหมู่เรียนรู้
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/category/AI For Creative"
                  className="transition-colors hover:text-white"
                >
                  AI For Creative
                </Link>
              </li>
              <li>
                <Link
                  href="/category/AI For Life"
                  className="transition-colors hover:text-white"
                >
                  AI For Life
                </Link>
              </li>
              <li>
                <Link
                  href="/category/AI For Research"
                  className="transition-colors hover:text-white"
                >
                  AI For Research
                </Link>
              </li>
              <li>
                <a
                  href="http://202.28.34.38/elearning/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  <span>MSU E-Learning</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-amber-400 uppercase">
              หน่วยงานผู้ดูแล
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin
                  size={16}
                  className="mt-0.5 shrink-0 text-amber-400"
                  aria-hidden="true"
                />
                <span>
                  สำนักวิทยบริการ มหาวิทยาลัยมหาสารคาม ต.ขามเรียง อ.กันทรวิชัย
                  จ.มหาสารคาม 44150
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe
                  size={16}
                  className="shrink-0 text-amber-400"
                  aria-hidden="true"
                />
                <span>Mahasarakham University</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} MSU SMARTLEARNING · AI-Training
            Platform, Mahasarakham University.
          </p>
          <p>พัฒนาเพื่อการเรียนรู้ตลอดชีวิต</p>
        </div>
      </div>
    </footer>
  );
}
