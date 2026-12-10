
"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    Activity,
    BarChart3,
    Bell,
    Building2,
    CalendarDays,
    ChevronRight,
    CircleHelp,
    ClipboardList,
    FileText,
    FolderOpen,
    Globe2,
    Headset,
    LayoutDashboard,
    LogOut,
    Menu,
    MessageSquare,
    PanelLeftClose,
    Search,
    Settings,
    ShieldCheck,
    Users,
    UserRound,
    X,
} from "lucide-react";
import toast from "react-hot-toast";
import { getAdminSession, logoutAdmin, type AdminUser } from "@/lib/admin-auth";

const navigation = [
    {
        title: "OVERVIEW",
        items: [
            { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
            { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
        ],
    },
    {
        title: "PROPERTY MANAGEMENT",
        items: [
            { label: "All Properties", href: "/admin/properties", icon: Building2 },
            { label: "Categories", href: "/admin/categories", icon: FolderOpen },
        ],
    },
    {
        title: "CLIENT RELATIONS",
        items: [
            { label: "Enquiries", href: "/admin/enquiries", icon: MessageSquare },
            { label: "Clients", href: "/admin/clients", icon: Users },
            { label: "Site Visits", href: "/admin/visits", icon: CalendarDays },
        ],
    },
    {
        title: "WEBSITE CONTENT",
        items: [
            { label: "Testimonials", href: "/admin/testimonials", icon: MessageSquare },
            { label: "Team Members", href: "/admin/team", icon: UserRound },
            { label: "Website Content", href: "/admin/content", icon: Globe2 },
        ],
    },
    {
        title: "OPERATIONS",
        items: [
            { label: "Documents", href: "/admin/documents", icon: FileText },
            { label: "Notifications", href: "/admin/notifications", icon: Bell },
        ],
    },
    {
        title: "ADMINISTRATION",
        items: [
            { label: "Staff & Roles", href: "/admin/staff", icon: ShieldCheck },
            { label: "Settings", href: "/admin/settings", icon: Settings },
            { label: "My Profile", href: "/admin/profile", icon: UserRound },
        ],
    },
];

export default function AdminShell({ children }: { children: ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();

    const [admin, setAdmin] = useState<AdminUser | null>(null);
    const [ready, setReady] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [collapsed, setCollapsed] = useState(false);
    const [logoutOpen, setLogoutOpen] = useState(false);
    const [search, setSearch] = useState("");

    useEffect(() => {
        const session = getAdminSession();

        if (!session) {
            router.replace("/admin/login");
            return;
        }

        setAdmin(session);
        setReady(true);
    }, [router]);

    useEffect(() => {
        setMobileOpen(false);
    }, [pathname]);

    const initials = admin?.name
        .split(" ")
        .map((part) => part[0])
        .slice(0, 2)
        .join("")
        .toUpperCase() || "AD";

    const currentPage =
        navigation
            .flatMap((group) => group.items)
            .find((item) => item.href === pathname)?.label || "Admin Workspace";

    const handleLogout = () => {
        logoutAdmin();
        toast.success("You have been signed out.");
        router.replace("/admin/login");
    };

    if (!ready || !admin) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#091321]">
                <div className="text-center">
                    <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-white/10 border-t-[var(--admin-accent)]" />
                    <p className="mt-4 text-[10px] tracking-[0.2em] text-slate-500">
                        SECURING ADMIN WORKSPACE
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div
            className="min-h-screen bg-[#091321] text-[#F7F4EE]"
            style={{ "--admin-accent": "var(--admin-accent, #C6A36B)" } as React.CSSProperties}
        >
            {mobileOpen && (
                <button
                    aria-label="Close sidebar"
                    onClick={() => setMobileOpen(false)}
                    className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r border-white/[0.07] bg-[#0E1A2A] transition-all duration-300 ${collapsed ? "lg:w-[86px]" : "lg:w-[270px]"
                    } ${mobileOpen
                        ? "translate-x-0"
                        : "-translate-x-full lg:translate-x-0"
                    } w-[270px]`}
            >
                {/* Brand */}
                <div className="flex h-[82px] shrink-0 items-center justify-between border-b border-white/[0.07] px-5">
                    <Link href="/admin" className="flex items-center gap-3 overflow-hidden">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--admin-accent)] text-xl font-bold text-[#14263D]">
                            A
                        </div>

                        {!collapsed && (
                            <div>
                                <p className="font-display text-lg font-semibold tracking-[0.13em] text-white">
                                    Builders
                                </p>
                                <p className="text-[9px] tracking-[0.22em] text-slate-500">
                                    ADMINISTRATION
                                </p>
                            </div>
                        )}
                    </Link>

                    <button
                        onClick={() => setMobileOpen(false)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-white/5 lg:hidden"
                        aria-label="Close menu"
                    >
                        <X size={19} />
                    </button>
                </div>

                {/* Navigation */}
                <div className="flex-1 overflow-y-auto px-3 py-5">
                    {navigation.map((group) => (
                        <div key={group.title} className="mb-6">
                            {!collapsed && (
                                <p className="mb-2 px-3 text-[9px] font-semibold tracking-[0.18em] text-slate-600">
                                    {group.title}
                                </p>
                            )}

                            <div className="space-y-1">
                                {group.items.map((item) => {
                                    const Icon = item.icon;
                                    const active = pathname === item.href;

                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            title={collapsed ? item.label : undefined}
                                            className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-[12px] transition ${active
                                                    ? "bg-[var(--admin-accent)] text-[#14263D] shadow-lg shadow-black/10"
                                                    : "text-slate-400 hover:bg-white/[0.05] hover:text-white"
                                                }`}
                                        >
                                            <Icon size={18} strokeWidth={1.8} />
                                            {!collapsed && (
                                                <span className="flex-1">{item.label}</span>
                                            )}
                                            {!collapsed && active && (
                                                <span className="h-1.5 w-1.5 rounded-full bg-[#14263D]" />
                                            )}
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Help card */}
                {!collapsed && (
                    <div className="mx-4 mb-4 rounded-2xl border border-white/[0.07] bg-[#15263A] p-4">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--admin-accent)]/10 text-[var(--admin-accent)]">
                            <Headset size={18} />
                        </div>
                        <p className="mt-3 text-xs font-semibold text-white">
                            Admin Support
                        </p>
                        <p className="mt-1 text-[10px] leading-5 text-slate-500">
                            Need help managing your workspace?
                        </p>
                        <Link
                            href="/admin/settings"
                            className="mt-3 inline-flex items-center gap-2 text-[10px] font-semibold text-[var(--admin-accent)]"
                        >
                            Help & settings <ChevronRight size={13} />
                        </Link>
                    </div>
                )}

                {/* Admin identity */}
                <div className="border-t border-white/[0.07] p-4">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--admin-accent)]/30 bg-[#25374A] text-xs font-bold text-[var(--admin-accent)]">
                            {initials}
                        </div>

                        {!collapsed && (
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-xs font-semibold text-white">
                                    {admin.name}
                                </p>
                                <p className="truncate text-[10px] text-slate-500">
                                    {admin.role}
                                </p>
                            </div>
                        )}

                        <button
                            onClick={() => setLogoutOpen(true)}
                            title="Sign out"
                            className="rounded-lg p-2 text-slate-500 transition hover:bg-rose-500/10 hover:text-rose-400"
                        >
                            <LogOut size={17} />
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main workspace */}
            <div
                className={`min-h-screen transition-all duration-300 ${collapsed ? "lg:pl-[86px]" : "lg:pl-[270px]"
                    }`}
            >
                {/* Topbar */}
                <header className="sticky top-0 z-30 flex h-[82px] items-center justify-between border-b border-white/[0.07] bg-[#0B1726]/95 px-4 backdrop-blur-xl sm:px-7 lg:px-9">
                    <div className="flex min-w-0 items-center gap-3">
                        <button
                            onClick={() => setMobileOpen(true)}
                            aria-label="Open navigation"
                            className="rounded-lg border border-white/10 p-2 text-slate-300 lg:hidden"
                        >
                            <Menu size={19} />
                        </button>

                        <button
                            onClick={() => setCollapsed(!collapsed)}
                            aria-label="Toggle sidebar width"
                            className="hidden rounded-lg border border-white/10 p-2 text-slate-400 transition hover:text-white lg:block"
                        >
                            <PanelLeftClose size={18} />
                        </button>

                        <div className="hidden sm:block">
                            <p className="text-[9px] tracking-[0.18em] text-slate-600">
                                Builders / ADMINISTRATION
                            </p>
                            <p className="mt-1 text-sm font-medium text-slate-200">
                                {currentPage}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-4">
                        <div className="hidden items-center gap-2 rounded-xl border border-white/[0.08] bg-[#142236] px-3 py-2 md:flex">
                            <Search size={15} className="text-slate-500" />
                            <input
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Search admin..."
                                className="w-32 bg-transparent text-xs text-white outline-none placeholder:text-slate-500"
                            />
                            <span className="rounded border border-white/10 px-1.5 py-0.5 text-[8px] text-slate-500">
                                DEMO
                            </span>
                        </div>

                        <Link
                            href="/admin/notifications"
                            aria-label="Notifications"
                            className="relative rounded-xl border border-white/[0.08] p-2.5 text-slate-300 transition hover:border-[var(--admin-accent)]/40 hover:text-[var(--admin-accent)]"
                        >
                            <Bell size={18} />
                            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-rose-400 ring-2 ring-[#0B1726]" />
                        </Link>

                        <Link
                            href="/admin/profile"
                            className="flex items-center gap-2 rounded-xl border border-white/[0.08] p-1.5 pr-3 transition hover:border-[var(--admin-accent)]/40"
                        >
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--admin-accent)]/15 text-[10px] font-bold text-[var(--admin-accent)]">
                                {initials}
                            </div>
                            <span className="hidden text-[11px] text-slate-300 sm:block">
                                Administrator
                            </span>
                        </Link>
                    </div>
                </header>

                <main className="mx-auto w-full max-w-[1700px] px-4 py-7 sm:px-7 lg:px-9 lg:py-9">
                    {children}
                </main>

                <footer className="border-t border-white/[0.06] px-5 py-5 text-center text-[9px] tracking-[0.12em] text-slate-600">
                    Builders CONSULTING GROUP · ADMINISTRATOR WORKSPACE · DEMO ENVIRONMENT
                </footer>
            </div>

            {/* Logout confirmation */}
            {logoutOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
                    <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#142236] p-6 shadow-2xl">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-500/10 text-rose-400">
                            <LogOut size={21} />
                        </div>

                        <h3 className="mt-5 text-lg font-semibold text-white">
                            Sign out of Admin?
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-slate-400">
                            You will need to sign in again to access the admin workspace.
                        </p>

                        <div className="mt-6 flex gap-3">
                            <button
                                onClick={() => setLogoutOpen(false)}
                                className="flex-1 rounded-xl border border-white/10 px-4 py-3 text-xs font-medium text-slate-300 hover:bg-white/5"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleLogout}
                                className="flex-1 rounded-xl bg-rose-500 px-4 py-3 text-xs font-semibold text-white hover:bg-rose-600"
                            >
                                Sign Out
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
