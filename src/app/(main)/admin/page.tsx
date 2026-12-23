"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { getSignOutCallbackUrl } from "@/lib/auth/login-destination";
import { useRouter } from "next/navigation";
import {
  Award,
  BookOpen,
  Building2,
  ChartNoAxesColumn,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Podcast,
  RefreshCw,
  Search,
  Settings2,
  ShieldAlert,
  Sun,
  UsersRound,
  X,
} from "lucide-react";
import TrainingWorkspace from "@/components/admin/TrainingWorkspace";
import PodcastManagement from "@/components/admin/PodcastManagement";
import UserList from "@/components/admin/UserList";
import CourseList from "@/components/admin/CourseList";
import AdminStats from "@/components/admin/AdminStats";
import OrganizationList from "@/components/admin/OrganizationList";
import { AdminBrand, AdminProfile } from "@/components/admin/AdminChrome";
import { getAdminNavItems, type AdminNavItem } from "@/lib/admin/presentation";

const trainingNavigation = [
  { id: "registrations", label: "ผู้ลงทะเบียน & เช็คชื่อ", description: "ตรวจรายชื่อและสถานะการเรียน" },
  { id: "certificates", label: "จัดการเกียรติบัตร", description: "ตรวจรายชื่อผู้เรียนสำเร็จ" },
  { id: "reports", label: "รายงานสถิติ", description: "สรุปและส่งออกรายงานการลงทะเบียน" },
] as const;

type Tab = AdminNavItem["id"] | (typeof trainingNavigation)[number]["id"];

function NavIcon({ id }: { id: Tab }) {
  if (id === "registrations") return <ClipboardList size={17} />;
  if (id === "certificates") return <Award size={17} />;
  if (id === "reports") return <ChartNoAxesColumn size={17} />;
  if (id === "dashboard") return <LayoutDashboard size={17} strokeWidth={1.9} />;
  if (id === "courses") return <BookOpen size={17} strokeWidth={1.9} />;
  if (id === "podcasts") return <Podcast size={17} strokeWidth={1.9} />;
  if (id === "users") return <UsersRound size={17} strokeWidth={1.9} />;
  return <Building2 size={17} strokeWidth={1.9} />;
}

function getTabLabel(item: (typeof trainingNavigation)[number] | AdminNavItem) {
  if (item.id === "dashboard") return "Overview";
  if (item.id === "courses") return "Courses";
  return item.label;
}

function getTabSubtitle(item: (typeof trainingNavigation)[number] | AdminNavItem) {
  return item.description;
}

const updatedAtFormatter = new Intl.DateTimeFormat("th-TH", {
  dateStyle: "medium",
  timeStyle: "short",
});

const THEME_STORAGE_KEY = "msu-admin-theme";
const THEME_CHANGE_EVENT = "msu-admin-theme-change";

function subscribeAdminTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_CHANGE_EVENT, callback);
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener("change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_CHANGE_EVENT, callback);
    media.removeEventListener("change", callback);
  };
}

function getAdminDarkSnapshot(): boolean {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "dark") return true;
    if (saved === "light") return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  } catch {
    return false;
  }
}

function getAdminDarkServerSnapshot(): boolean {
  return false;
}

function LoadingState() {
  return (
    <div className="admin-dashboard-state flex min-h-screen items-center justify-center px-6">
      <div className="text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-[#d7e7ed] border-t-[#f77f00]" />
        <p className="mt-4 text-sm font-medium text-[#003049]">กำลังตรวจสอบสิทธิ์...</p>
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const userRole = session?.user?.role;
  const isOrgAdmin = userRole === "ORG_ADMIN";
  const isAdmin = userRole === "ADMIN";
  const existingNav = getAdminNavItems(isOrgAdmin ? "ORG_ADMIN" : "ADMIN");
  const canAccessTraining = isAdmin || (isOrgAdmin && Boolean(session?.user?.organizationId));
  const navItems = [
    ...existingNav.slice(0, 2),
    ...(canAccessTraining ? trainingNavigation : []),
    ...existingNav.slice(2),
  ];

  const [collapsed, setCollapsed] = useState(false);
  const [navigationSearch, setNavigationSearch] = useState("");
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [createCourse, setCreateCourse] = useState(false);
  const [refreshIndex, setRefreshIndex] = useState(0);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const darkMode = useSyncExternalStore(
    subscribeAdminTheme,
    getAdminDarkSnapshot,
    getAdminDarkServerSnapshot,
  );

  const toggleDarkMode = () => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, darkMode ? "light" : "dark");
      window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    if (status === "loading") return;
    if (!session?.user || (!isAdmin && !isOrgAdmin)) {
      router.push("/");
    }
  }, [isAdmin, isOrgAdmin, router, session, status]);

  useEffect(() => {
    if (!isSidebarOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsSidebarOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isSidebarOpen]);

  if (status === "loading") return <LoadingState />;

  if (!isAdmin && !isOrgAdmin) {
    return (
      <div className="admin-dashboard-state flex min-h-screen items-center justify-center px-6">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-[#fff1f0] text-[#d62828]">
            <ShieldAlert size={30} />
          </div>
          <h2 className="mt-5 text-xl font-bold text-[#003049]">ไม่มีสิทธิ์เข้าถึง</h2>
          <p className="mt-2 text-sm text-slate-500">คุณไม่มีสิทธิ์ในการเข้าถึงหน้านี้</p>
        </div>
      </div>
    );
  }

  const currentNav = navItems.find((item) => item.id === activeTab) ?? navItems[0];
  const displayName = session?.user?.name || "ผู้ดูแลระบบ";

  const handleTabChange = (tab: Tab) => {
    setNavigationSearch("");
    setCreateCourse(false);
    setActiveTab(tab);
    setIsSidebarOpen(false);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <AdminStats
            refreshIndex={refreshIndex}
            onUpdatedAt={setUpdatedAt}
            onNavigateCourses={() => handleTabChange("courses")}
          />
        );
      case "registrations":
      case "certificates":
      case "reports":
        return canAccessTraining ? <TrainingWorkspace mode={activeTab} /> : null;
      case "users":
        return isAdmin ? <UserList /> : null;
      case "courses":
        return <CourseList initiallyCreating={createCourse} />;
      case "podcasts":
        return isAdmin ? <PodcastManagement /> : null;
      case "organizations":
        return isAdmin ? <OrganizationList /> : null;
      default:
        return null;
    }
  };

  const filteredSearchNav = navigationSearch.trim()
    ? navItems.filter((item) =>
        `${item.label} ${item.description}`
          .toLowerCase()
          .includes(navigationSearch.trim().toLowerCase()),
      )
    : [];

  return (
    <div
      className={`admin-dashboard relative isolate min-h-screen overflow-x-clip transition-colors duration-200 ${darkMode ? "dark !bg-[#08131c]" : "!bg-[#f6f8fa]"}`}
    >
      <button
        type="button"
        aria-label="ปิดเมนู"
        data-open={isSidebarOpen}
        tabIndex={-1}
        className="admin-drawer-backdrop fixed inset-0 z-40 bg-[#001f30]/55 backdrop-blur-xs lg:hidden"
        onClick={() => setIsSidebarOpen(false)}
      />

      <div className="relative flex min-h-screen">
        {/* Sidebar */}
        <aside
          id="admin-drawer"
          data-open={isSidebarOpen}
          className={`admin-drawer fixed inset-y-0 left-0 z-50 flex w-[16.5rem] max-w-[90vw] shrink-0 flex-col border-r border-[#e6ebef] bg-white text-[#003049] transition-[width,background-color,border-color] duration-200 dark:border-[#1c3142] dark:bg-[#0b1822] dark:text-slate-100 lg:sticky lg:top-0 lg:h-screen ${collapsed ? "lg:w-[4.75rem]" : ""}`}
        >
          <div
            className={`flex h-[4.25rem] shrink-0 items-center border-b border-[#e6ebef] dark:border-[#1c3142] ${collapsed ? "lg:justify-center lg:px-2" : "justify-between px-5"}`}
          >
            <div className={collapsed ? "min-w-0 lg:hidden" : "min-w-0"}>
              <AdminBrand />
            </div>
            {collapsed && (
              <Link
                href="/"
                aria-label="กลับหน้าหลัก MSU AI-Training"
                className="relative hidden h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-[#e6ebef] bg-white shadow-sm transition-transform hover:scale-[1.03] dark:border-[#1c3142] dark:bg-[#0d1d29] lg:flex"
              >
                <Image
                  src="/logo_etraining.png"
                  alt="MSU AI-Training"
                  width={40}
                  height={40}
                  className="h-full w-full object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full border-2 border-white bg-[#fcbf49] dark:border-[#0b1822]"
                />
              </Link>
            )}
            <button
              type="button"
              aria-label="ปิดเมนู"
              className="rounded-lg p-1.5 text-slate-500 transition hover:bg-[#f2f6f8] dark:text-slate-400 dark:hover:bg-[#132635] lg:hidden"
              onClick={() => setIsSidebarOpen(false)}
            >
              <X size={20} />
            </button>
          </div>

          <nav
            className={`flex-1 space-y-1.5 overflow-y-auto ${collapsed ? "lg:p-2.5" : "p-3.5"}`}
            aria-label="เมนูผู้ดูแลระบบ"
          >
            <div
              className={`px-3 pb-1.5 pt-1 text-[11px] font-semibold uppercase tracking-wider text-[#6c8ea2] ${collapsed ? "lg:sr-only" : ""}`}
            >
              Workspace
            </div>
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-label={getTabLabel(item)}
                  title={`${getTabLabel(item)} — ${item.description}`}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => handleTabChange(item.id)}
                  className={`group flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f77f00]/40 ${collapsed ? "lg:justify-center lg:px-0" : ""} ${
                    isActive
                      ? "bg-linear-to-r from-[#003049] to-[#175270] text-white shadow-[0_6px_16px_-6px_rgba(0,48,73,0.45)] dark:from-[#f77f00] dark:to-[#d96b00] dark:shadow-[0_6px_16px_-6px_rgba(247,127,0,0.45)]"
                      : "text-[#2f5a73] hover:bg-[#f2f6f8] hover:text-[#003049] dark:text-slate-300 dark:hover:bg-[#132635] dark:hover:text-white"
                  }`}
                >
                  <span className="shrink-0">
                    <NavIcon id={item.id} />
                  </span>
                  <span className={`min-w-0 truncate ${collapsed ? "lg:sr-only" : ""}`}>
                    {getTabLabel(item)}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Bottom Workspace Card */}
          <div className={`border-t border-[#e6ebef] p-3.5 dark:border-[#1c3142] ${collapsed ? "lg:hidden" : ""}`}>
            <div className="admin-glass-card--soft rounded-2xl border border-[#e6ebef] p-3.5 dark:border-[#1c3142]">
              <div className="flex items-center gap-2 text-xs font-bold text-[#003049] dark:text-white">
                <Settings2 size={16} className="shrink-0 text-[#b35900] dark:text-[#fcbf49]" aria-hidden="true" />
                <span>Admin workspace</span>
              </div>
              <p className="mt-1.5 text-xs font-semibold text-[#003049] dark:text-slate-100">
                {isOrgAdmin ? "Org Admin (เฉพาะหน่วยงาน)" : "System Admin (ทั้งหมด)"}
              </p>
              <p className="mt-0.5 text-[11px] text-[#6c8ea2] dark:text-[#9fb7c5]">
                {isOrgAdmin
                  ? "จัดการหลักสูตรและข้อมูลในหน่วยงาน"
                  : "เข้าถึงภาพรวม หน่วยงาน และพอดแคสต์ทั้งหมด"}
              </p>
            </div>
          </div>
        </aside>

        {/* Main Column */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Sticky Top Header */}
          <header className="sticky top-0 z-30 h-[4.25rem] border-b border-[#e6ebef] bg-white/90 backdrop-blur-md transition-colors dark:border-[#1c3142] dark:bg-[#0b1822]/90">
            <div className="mx-auto flex h-full max-w-[1600px] items-center justify-between gap-3 px-4 sm:px-6">
              <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={() => setCollapsed(!collapsed)}
                  aria-label={collapsed ? "ขยายเมนู" : "ย่อเมนู"}
                  title={collapsed ? "ขยายเมนู" : "ย่อเมนู"}
                  className="hidden rounded-xl p-2 text-[#2f5a73] transition hover:bg-[#f2f6f8] hover:text-[#003049] dark:text-slate-300 dark:hover:bg-[#132635] dark:hover:text-white lg:block"
                >
                  {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
                </button>
                <button
                  type="button"
                  aria-label="เปิดเมนู"
                  aria-expanded={isSidebarOpen}
                  aria-controls="admin-drawer"
                  className="rounded-xl p-2 text-[#003049] transition hover:bg-[#f2f6f8] dark:text-slate-200 dark:hover:bg-[#132635] lg:hidden"
                  onClick={() => setIsSidebarOpen(true)}
                >
                  <Menu size={20} />
                </button>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h1 className="truncate text-base font-bold text-[#003049] dark:text-white sm:text-lg">
                      {getTabLabel(currentNav)}
                    </h1>
                    <span className="hidden items-center rounded-full bg-[#e3ecf1] px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap text-[#003049] dark:bg-[#173042] dark:text-[#9fb7c5] sm:inline-flex">
                      {isOrgAdmin ? "Organization Scope" : "System Scope"}
                    </span>
                  </div>
                  <p className="truncate text-[11px] text-[#6c8ea2] dark:text-[#9fb7c5]">
                    {activeTab === "dashboard"
                      ? updatedAt
                        ? `อัปเดตล่าสุด: ${updatedAtFormatter.format(new Date(updatedAt))}`
                        : "กำลังโหลดเวลาอัปเดต..."
                      : getTabSubtitle(currentNav)}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
                {/* Compact Header Menu Search */}
                <label className="relative hidden items-center md:flex">
                  <span className="sr-only">ค้นหาเมนู</span>
                  <Search
                    size={15}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 text-[#6c8ea2]"
                  />
                  <input
                    value={navigationSearch}
                    onChange={(event) => setNavigationSearch(event.target.value)}
                    placeholder="ค้นหาเมนู..."
                    className="w-44 rounded-xl border border-[#e6ebef] bg-[#f6f8fa] py-2 pl-9 pr-3 text-xs text-[#003049] placeholder:text-[#6c8ea2] transition focus:border-[#9fb7c5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#003049]/15 dark:border-[#1c3142] dark:bg-[#112331] dark:text-slate-100 dark:focus:border-[#2f5a73] dark:focus:bg-[#0d1d29] dark:focus:ring-[#f77f00]/35 xl:w-56"
                  />
                  {navigationSearch.trim() && (
                    <div className="absolute inset-x-0 top-full z-40 mt-1.5 rounded-xl border border-[#e6ebef] bg-white p-1.5 shadow-lg dark:border-[#1c3142] dark:bg-[#0d1d29]">
                      {filteredSearchNav.length ? (
                        filteredSearchNav.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleTabChange(item.id)}
                            className="flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs font-semibold text-[#003049] transition hover:bg-[#f2f6f8] dark:text-slate-100 dark:hover:bg-[#132635]"
                          >
                            <span className="truncate">{getTabLabel(item)}</span>
                            <span className="shrink-0 font-normal text-[#6c8ea2] dark:text-[#9fb7c5]">
                              {item.description}
                            </span>
                          </button>
                        ))
                      ) : (
                        <p className="px-3 py-2 text-xs text-[#6c8ea2]">ไม่พบเมนูที่ค้นหา</p>
                      )}
                    </div>
                  )}
                </label>

                {activeTab === "dashboard" && (
                  <button
                    type="button"
                    aria-label="รีเฟรชข้อมูล"
                    title="รีเฟรชข้อมูลสถิติ"
                    onClick={() => setRefreshIndex((value) => value + 1)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#e6ebef] bg-white px-2.5 py-2 text-xs font-semibold text-[#003049] transition-colors hover:bg-[#f2f6f8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f77f00] dark:border-[#1c3142] dark:bg-[#0d1d29] dark:text-slate-200 dark:hover:bg-[#132635] sm:px-3"
                  >
                    <RefreshCw size={14} aria-hidden="true" />
                    <span className="hidden sm:inline">รีเฟรช</span>
                  </button>
                )}

                {/* Dark Mode Toggle */}
                <button
                  type="button"
                  onClick={toggleDarkMode}
                  aria-label={darkMode ? "สลับเป็นโหมดสว่าง" : "สลับเป็นโหมดมืด"}
                  aria-pressed={darkMode}
                  title={darkMode ? "สลับเป็นโหมดสว่าง" : "สลับเป็นโหมดมืด"}
                  className="rounded-xl border border-[#e6ebef] bg-white p-2 text-[#003049] transition-colors hover:bg-[#f2f6f8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f77f00] dark:border-[#1c3142] dark:bg-[#0d1d29] dark:text-[#fcbf49] dark:hover:bg-[#132635]"
                >
                  {darkMode ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
                </button>

                {activeTab !== "courses" && (
                  <button
                    type="button"
                    className="hidden shrink-0 items-center gap-1.5 rounded-xl bg-[#003049] px-3 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#00263a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f77f00] dark:bg-[#f77f00] dark:hover:bg-[#d96b00] lg:inline-flex"
                    onClick={() => {
                      setCreateCourse(true);
                      setActiveTab("courses");
                    }}
                  >
                    <Plus size={15} aria-hidden="true" />
                    <span>เพิ่มหลักสูตรใหม่</span>
                  </button>
                )}

                <div className="border-l border-[#e6ebef] pl-2 dark:border-[#1c3142]">
                  <details className="relative min-w-0">
                    <summary
                      className="cursor-pointer list-none rounded-full [&::-webkit-details-marker]:hidden"
                      aria-label="เมนูบัญชีผู้ดูแลระบบ"
                    >
                      <AdminProfile
                        displayName={displayName}
                        isOrgAdmin={isOrgAdmin}
                        avatarUrl={session?.user?.image}
                        avatarSeed={session?.user?.id || displayName}
                      />
                    </summary>
                    <div className="absolute right-0 z-50 mt-2 w-48 rounded-2xl border border-[#e6ebef] bg-white p-1.5 shadow-lg dark:border-[#1c3142] dark:bg-[#0d1d29]">
                      <div className="border-b border-[#e6ebef] px-3 py-2 dark:border-[#1c3142] sm:hidden">
                        <p className="truncate text-xs font-bold text-[#003049] dark:text-white">
                          {displayName}
                        </p>
                        <p className="text-[11px] text-[#6c8ea2] dark:text-[#9fb7c5]">
                          {isOrgAdmin ? "Organization Scope" : "System Scope"}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          void signOut({ callbackUrl: getSignOutCallbackUrl() })
                        }
                        className="mt-1 flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm font-medium text-[#d62828] transition hover:bg-[#fff1f0] dark:text-red-400 dark:hover:bg-red-500/15 sm:mt-0"
                      >
                        <LogOut size={15} aria-hidden="true" />
                        <span>ออกจากระบบ</span>
                      </button>
                    </div>
                  </details>
                </div>
              </div>
            </div>
          </header>

          {/* Main Content Area */}
          <main className="mx-auto w-full max-w-[1600px] flex-1 p-4 sm:p-6">
            <div key={`admin-content-${activeTab}`} className="admin-content-enter min-h-[31rem]">
              {renderTabContent()}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
