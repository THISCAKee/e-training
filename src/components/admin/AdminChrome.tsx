import Image from "next/image";
import Link from "next/link";
import GeneratedAvatar from "@/components/GeneratedAvatar";

export function AdminBrand() {
  return (
    <Link
      href="/"
      aria-label="กลับหน้าหลัก MSU AI-Training"
      className="group flex min-w-0 items-center gap-3 rounded-xl py-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f77f00]"
    >
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#e6ebef] bg-white shadow-sm transition-transform duration-200 group-hover:scale-[1.03] dark:border-[#1c3142] dark:bg-[#0d1d29]">
        <Image
          src="/logo_etraining.png"
          alt="MSU AI-Training"
          width={40}
          height={40}
          className="h-full w-full object-cover"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-white bg-[#fcbf49] dark:border-[#0b1822]"
        />
      </div>
      <div className="min-w-0 leading-tight">
        <p className="text-[11px] font-bold uppercase leading-none tracking-wider text-[#f77f00]">
          ADMIN DASHBOARD
        </p>
        <p className="mt-1 truncate text-sm font-bold uppercase tracking-tight text-[#003049] dark:text-white">
          MSU Smart Learning
        </p>
      </div>
    </Link>
  );
}

export function AdminProfile({
  displayName,
  isOrgAdmin,
  avatarUrl,
  avatarSeed,
}: {
  displayName: string;
  isOrgAdmin: boolean;
  avatarUrl?: string | null;
  avatarSeed?: string;
}) {
  return (
    <div className="flex min-w-0 items-center gap-2.5 rounded-full py-1 pl-1 pr-1.5 transition-colors hover:bg-[#f2f6f8]/80 dark:hover:bg-[#132635]">
      <div
        className="relative size-9 shrink-0 overflow-hidden rounded-full bg-linear-to-br from-[#003049] to-[#2f5a73] ring-1 ring-[#003049]/15 transition-transform duration-200 hover:scale-[1.03] dark:ring-white/15"
        role="img"
        aria-label={`รูปประจำตัว ${displayName}`}
      >
        {avatarUrl ? (
          <Image
            src={avatarUrl}
            alt=""
            fill
            unoptimized
            sizes="36px"
            referrerPolicy="no-referrer"
            className="object-cover"
          />
        ) : (
          <GeneratedAvatar seed={avatarSeed || displayName} />
        )}
      </div>
      <div className="min-w-0 text-left leading-tight">
        <p className="max-w-24 truncate text-xs font-bold text-[#003049] dark:text-white sm:max-w-36">
          {displayName}
        </p>
        <p className="hidden text-[11px] text-[#6c8ea2] dark:text-[#9fb7c5] sm:block">
          {isOrgAdmin ? "Organization Admin" : "Administrator"}
        </p>
      </div>
    </div>
  );
}
