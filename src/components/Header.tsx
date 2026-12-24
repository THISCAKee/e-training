"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChartColumn,
  Check,
  ChevronDown,
  LayoutDashboard,
  LibraryBig,
  LogIn,
  LogOut,
  Menu,
  Mic,
  Podcast,
  X,
} from "lucide-react";
import GeneratedAvatar from "./GeneratedAvatar";
import styles from "./Header.module.css";
import { getSignOutCallbackUrl } from "@/lib/auth/login-destination";

const navigation = [
  { href: "/courses", label: "หลักสูตรทั้งหมด", icon: LibraryBig },
  { href: "/library-talk", label: "MSU Library Talk", icon: Mic },
  { href: "/podcasts", label: "Void Podcast", icon: Podcast },
  { href: "/stats", label: "ข้อมูลและสถิติ", icon: ChartColumn },
];

export default function Header() {
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const [panel, setPanel] = useState<{
    name: "mobile" | "profile";
    pathname: string;
  } | null>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const profileButtonRef = useRef<HTMLButtonElement>(null);
  const mobileButtonRef = useRef<HTMLButtonElement>(null);
  const openPanel = panel?.pathname === pathname ? panel.name : null;
  const isAdmin =
    session?.user?.role === "ADMIN" || session?.user?.role === "ORG_ADMIN";
  const avatarSeed =
    session?.user?.id || session?.user?.email || session?.user?.name || "member";
  const displayName = session?.user?.name || "บัญชีของฉัน";

  function togglePanel(name: "mobile" | "profile") {
    setPanel(openPanel === name ? null : { name, pathname });
  }

  useEffect(() => {
    if (!openPanel) return;

    function handlePointerDown(event: PointerEvent) {
      if (openPanel === "profile") {
        if (
          profileRef.current &&
          !profileRef.current.contains(event.target as Node)
        ) {
          setPanel(null);
        }
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setPanel(null);
      (openPanel === "profile"
        ? profileButtonRef
        : mobileButtonRef
      ).current?.focus();
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openPanel]);

  useEffect(() => {
    if (openPanel !== "mobile") return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [openPanel]);

  if (pathname.startsWith("/admin")) return null;

  return (
    <>
      <header className={styles.header}>
        <div className={styles.inner}>
          <Link
            href="/"
            className={styles.brand}
            onClick={() => setPanel(null)}
            aria-label="MSU Smartlearning หน้าหลัก"
          >
            <Image
              src="/logo_etraining.png"
              alt=""
              width={80}
              height={49}
              className={styles.logo}
            />
            <span className={styles.brandText}>
              <strong>MSU SMARTLEARNING</strong>
              <span>สำนักวิทยบริการ มหาวิทยาลัยมหาสารคาม</span>
            </span>
          </Link>

          <nav aria-label="เมนูหลัก" className={styles.navigation}>
            {navigation.map(({ href, label, icon: Icon }) => {
              const active =
                pathname === href || pathname.startsWith(`${href}/`);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setPanel(null)}
                  className={styles.navLink}
                >
                  <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
                  <span>{label}</span>
                  <span className={styles.activeDot} aria-hidden="true" />
                </Link>
              );
            })}
          </nav>

          <div className={styles.actions}>
            {status === "loading" ? (
              <div role="status" className={styles.skeleton}>
                <span className="sr-only">กำลังโหลดข้อมูลผู้ใช้</span>
              </div>
            ) : session ? (
              <div
                ref={profileRef}
                className={styles.profile}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    setPanel(null);
                  }
                }}
              >
                <button
                  ref={profileButtonRef}
                  type="button"
                  className={styles.profileButton}
                  aria-label={`เมนูบัญชีผู้ใช้ ${displayName}`}
                  aria-expanded={openPanel === "profile"}
                  aria-controls="header-account-panel"
                  onClick={() => togglePanel("profile")}
                >
                  <span key={avatarSeed} className={styles.avatarEntrance}>
                    <span className={styles.avatarShell}>
                      <GeneratedAvatar seed={avatarSeed} />
                      <span className={styles.onlineBadge}>
                        <Check size={9} strokeWidth={3} />
                      </span>
                    </span>
                  </span>
                  <span className={styles.identity}>
                    <span className={styles.greeting}>สวัสดี,</span>
                    <strong>{displayName}</strong>
                  </span>
                  <ChevronDown
                    className={styles.chevron}
                    size={15}
                    aria-hidden="true"
                  />
                </button>

                {openPanel === "profile" && (
                  <div id="header-account-panel" className={styles.dropdown}>
                    <div className={styles.accountCard}>
                      <span className={styles.cardAvatar}>
                        <GeneratedAvatar seed={avatarSeed} />
                      </span>
                      <div className={styles.accountIdentity}>
                        <strong>{displayName}</strong>
                        <span>{session.user?.email}</span>
                        <span className={styles.accountStatus}>
                          <span /> เข้าสู่ระบบแล้ว
                        </span>
                      </div>
                    </div>
                    <div className={styles.dropdownLinks}>
                      <Link
                        href={isAdmin ? "/admin" : "/dashboard"}
                        onClick={() => setPanel(null)}
                        className={styles.dropdownLink}
                      >
                        <span className={styles.menuIcon}>
                          <LayoutDashboard size={18} />
                        </span>
                        <span>
                          {isAdmin ? "Dashboard" : "หลักสูตรที่ลงเรียน"}
                        </span>
                        <ArrowUpRight size={15} className={styles.menuArrow} />
                      </Link>
                      <button
                        type="button"
                        className={`${styles.dropdownLink} ${styles.signOut}`}
                        onClick={() => {
                          setPanel(null);
                          void signOut({ callbackUrl: getSignOutCallbackUrl() });
                        }}
                      >
                        <span className={styles.menuIcon}>
                          <LogOut size={18} />
                        </span>
                        <span>ออกจากระบบ</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/login"
                onClick={() => setPanel(null)}
                className={styles.loginButton}
              >
                <span>เข้าสู่ระบบ</span>
                <LogIn size={16} aria-hidden="true" />
              </Link>
            )}

            <button
              ref={mobileButtonRef}
              type="button"
              className={styles.mobileButton}
              aria-label={
                openPanel === "mobile" ? "ปิดเมนูหลัก" : "เปิดเมนูหลัก"
              }
              aria-expanded={openPanel === "mobile"}
              aria-controls="header-mobile-drawer"
              onClick={() => togglePanel("mobile")}
            >
              {openPanel === "mobile" ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      {openPanel === "mobile" && (
        <div className={styles.drawerOverlay}>
          <div
            className={styles.drawerBackdrop}
            aria-hidden="true"
            onClick={() => setPanel(null)}
          />
          <aside
            id="header-mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="เมนูนำทางมือถือ"
            className={styles.drawerPanel}
          >
            <div className={styles.drawerHeader}>
              <div className={styles.drawerBrand}>
                <Image
                  src="/logo_etraining.png"
                  alt=""
                  width={56}
                  height={34}
                  className={styles.drawerLogo}
                />
                <span>MSU SMARTLEARNING</span>
              </div>
              <button
                type="button"
                className={styles.drawerClose}
                aria-label="ปิดเมนู"
                onClick={() => setPanel(null)}
              >
                <X size={20} />
              </button>
            </div>

            {session && (
              <div className={styles.drawerAccount}>
                <span className={styles.cardAvatar}>
                  <GeneratedAvatar seed={avatarSeed} />
                </span>
                <div className={styles.accountIdentity}>
                  <strong>{displayName}</strong>
                  <span>{session.user?.email}</span>
                </div>
              </div>
            )}

            <nav aria-label="เมนูหลักมือถือ" className={styles.drawerNav}>
              {navigation.map(({ href, label, icon: Icon }) => {
                const active =
                  pathname === href || pathname.startsWith(`${href}/`);
                return (
                  <Link
                    key={href}
                    href={href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setPanel(null)}
                    className={styles.drawerLink}
                  >
                    <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
                    <span>{label}</span>
                  </Link>
                );
              })}

              {session && (
                <Link
                  href={isAdmin ? "/admin" : "/dashboard"}
                  onClick={() => setPanel(null)}
                  className={styles.drawerLink}
                >
                  <LayoutDashboard
                    size={18}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <span>{isAdmin ? "Dashboard" : "หลักสูตรที่ลงเรียน"}</span>
                </Link>
              )}
            </nav>

            <div className={styles.drawerFooter}>
              {session ? (
                <button
                  type="button"
                  className={styles.drawerSignOut}
                  onClick={() => {
                    setPanel(null);
                    void signOut({ callbackUrl: getSignOutCallbackUrl() });
                  }}
                >
                  <LogOut size={17} aria-hidden="true" />
                  <span>ออกจากระบบ</span>
                </button>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setPanel(null)}
                  className={styles.drawerLogin}
                >
                  <LogIn size={17} aria-hidden="true" />
                  <span>เข้าสู่ระบบ</span>
                </Link>
              )}
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
