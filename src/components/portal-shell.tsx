
"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    LayoutDashboard,
    Building2,
    MessageSquare,
    Heart,
    CalendarDays,
    FolderOpen,
    Bell,
    UserRound,
    Settings,
    Headset,
    LogOut,
    Menu,
    X,
    Search,
    ChevronLeft,
    ChevronRight,
    ArrowUpRight,
    PanelLeftClose,
} from "lucide-react";
import { getClient, logoutClient, type PortalClient } from "@/lib/client-portal";
import toast from "react-hot-toast";

const navigation = [
    {
        label: "WORKSPACE",
        items: [
            { label: "Dashboard", href: "/client", icon: LayoutDashboard },
            { label: "Properties", href: "/client/properties", icon: Building2 },
            { label: "My Enquiries", href: "/client/enquiries", icon: MessageSquare },
            { label: "Saved Properties", href: "/client/saved", icon: Heart },
            { label: "Site Visits", href: "/client/visits", icon: CalendarDays },
        ],
    },
    {
        label: "MY ACCOUNT",
        items: [
            { label: "Documents", href: "/client/documents", icon: FolderOpen },
            { label: "Notifications", href: "/client/notifications", icon: Bell },
            { label: "My Profile", href: "/client/profile", icon: UserRound },
            { label: "Settings", href: "/client/settings", icon: Settings },
        ],
    },
];

export default function PortalShell({
    children,
}: {
    children: ReactNode;
}) {
    const pathname = usePathname();
    const router = useRouter();

    const [client, setClient] = useState<PortalClient | null>(null);
    const [ready, setReady] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [collapsed, setCollapsed] = useState(false);
    const [logoutOpen, setLogoutOpen] = useState(false);
    const [search, setSearch] = useState("");

    useEffect(() => {
        const currentClient = getClient();

        if (!currentClient) {
            router.replace("/client/login");
            return;
        }

        setClient(currentClient);
        setReady(true);
    }, [router]);

    useEffect(() => {
        setMobileOpen(false);
    }, [pathname]);

    const initials = client?.name
        .split(" ")
        .map((part) => part[0])
        .slice(0, 2)
        .join("")
        .toUpperCase() || "CL";

    const handleLogout = () => {
        logoutClient();
        toast.success("You have been logged out.");
        router.replace("/client/login");
    };

    if (!ready || !client) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#0B1421]">
                <div className="text-center">
                    <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-white/10 border-t-[var(--portal-accent)]" />
                    <p className="mt-4 text-xs tracking-widest text-slate-400">
                        PREPARING YOUR WORKSPACE
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0B1421] text-[#F7F4EE]">
            {/* Mobile overlay */}
            {mobileOpen && (
                <button
                    aria-label="Close navigation"
                    onClick={() => setMobileOpen(false)}
                    className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-white/[0.07] bg-[#101C2C] transition-all duration-300 ${collapsed ? "lg:w-[88px]" : "lg:w-[270px]"
                    } ${mobileOpen
                        ? "translate-x-0"
                        : "-translate-x-full lg:translate-x-0"
                    }`}
            >
                {/* Brand */}
                <div className="flex h-[82px] shrink-0 items-center justify-between border-b border-white/[0.07] px-5">
                    <Link href="/client" className="flex items-center gap-3 overflow-hidden">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--portal-accent)] text-xl font-bold text-[#14263D]">
                            A
                        </div>

                        {!collapsed && (
                            <div>
                                <p className="font-display text-lg font-semibold tracking-[0.12em] text-[#F7F4EE]">
                                    Builders
                                </p>
                                <p className="text-[9px] tracking-[0.24em] text-slate-400">
                                    CLIENT PORTAL
                                </p>
                            </div>
                        )}
                    </Link>

                    <button
                        onClick={() => setMobileOpen(false)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-white/5 lg:hidden"
                        aria-label="Close sidebar"
                    >
                        <X size={19} />
                    </button>
                </div>

                {/* Navigation */}
                <div className="flex-1 overflow-y-auto px-4 py-6">
                    {navigation.map((group) => (
                        <div key={group.label} className="mb-8">
                            {!collapsed && (
                                <p className="mb-3 px-3 text-[9px] font-semibold tracking-[0.2em] text-slate-500">
                                    {group.label}
                                </p>
                            )}

                            <div className="space-y-1">
                                {group.items.map((item) => {
                                    const active = pathname === item.href;
                                    const Icon = item.icon;

                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            title={collapsed ? item.label : undefined}
                                            className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] transition ${active
                                                    ? "bg-[var(--portal-accent)] text-[#172235] shadow-lg shadow-black/10"
                                                    : "text-slate-400 hover:bg-white/[0.05] hover:text-white"
                                                }`}
                                        >
                                            <Icon size={19} strokeWidth={1.8} />
                                            {!collapsed && (
                                                <span className="flex-1">{item.label}</span>
                                            )}

                                            {item.label === "Notifications" && !collapsed && (
                                                <span className={`flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[9px] font-semibold ${active
                                                        ? "bg-[#14263D] text-[#F7F4EE]"
                                                        : "bg-rose-500 text-white"
                                                    }`}>
                                                    2
                                                </span>
                                            )}
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Support */}
                {!collapsed && (
                    <div className="mx-4 mb-4 rounded-2xl border border-white/[0.07] bg-[#17283B] p-4">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--portal-accent)]/10 text-[var(--portal-accent)]">
                            <Headset size={18} />
                        </div>
                        <p className="mt-3 text-sm font-medium text-white">
                            Need assistance?
                        </p>
                        <p className="mt-1 text-[11px] leading-5 text-slate-400">
                            Have a question about a property or your enquiry?
                        </p>
                        <Link
                            href="/contact"
                            className="mt-3 flex items-center gap-2 text-xs font-semibold text-[var(--portal-accent)]"
                        >
                            Contact support <ArrowUpRight size={14} />
                        </Link>
                    </div>
                )}

                {/* User profile */}
                <div className="border-t border-white/[0.07] p-4">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--portal-accent)]/40 bg-[#26374A] text-xs font-semibold text-[var(--portal-accent)]">
                            {initials}
                        </div>

                        {!collapsed && (
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-xs font-semibold text-white">
                                    {client.name}
                                </p>
                                <p className="truncate text-[10px] text-slate-500">
                                    Client Account
                                </p>
                            </div>
                        )}

                        <button
                            onClick={() => setLogoutOpen(true)}
                            title="Logout"
                            className="rounded-lg p-2 text-slate-500 transition hover:bg-rose-500/10 hover:text-rose-400"
                        >
                            <LogOut size={17} />
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main content */}
            <div className={`min-h-screen transition-all duration-300 ${collapsed ? "lg:pl-[88px]" : "lg:pl-[270px]"
                }`}>
                {/* Topbar */}
                <header className="sticky top-0 z-30 flex h-[82px] items-center justify-between border-b border-white/[0.07] bg-[#0D1827]/95 px-4 backdrop-blur-xl sm:px-7 lg:px-9">
                    <div className="flex min-w-0 items-center gap-3">
                        <button
                            onClick={() => setMobileOpen(true)}
                            className="rounded-lg border border-white/10 p-2 text-slate-300 lg:hidden"
                            aria-label="Open navigation"
                        >
                            <Menu size={19} />
                        </button>

                        <button
                            onClick={() => setCollapsed(!collapsed)}
                            className="hidden rounded-lg border border-white/10 p-2 text-slate-400 transition hover:text-white lg:block"
                            title="Toggle sidebar"
                        >
                            {collapsed ? <ChevronRight size={18} /> : <PanelLeftClose size={18} />}
                        </button>

                        <div className="hidden min-w-0 sm:block">
                            <p className="truncate text-[10px] tracking-[0.17em] text-slate-500">
                                Builders / CLIENT WORKSPACE
                            </p>
                            <p className="mt-1 truncate text-sm font-medium text-slate-200">
                                {navigation.flatMap((g) => g.items).find((item) => item.href === pathname)?.label || "Client Portal"}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-4">
                        <div className="hidden items-center gap-2 rounded-xl border border-white/[0.08] bg-[#142236] px-3 py-2 md:flex">
                            <Search size={15} className="text-slate-500" />
                            <input
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Search workspace..."
                                className="w-36 bg-transparent text-xs text-white outline-none placeholder:text-slate-500"
                            />
                            <kbd className="rounded border border-white/10 px-1.5 py-0.5 text-[9px] text-slate-500">
                                DEMO
                            </kbd>
                        </div>

                        <Link
                            href="/client/notifications"
                            className="relative rounded-xl border border-white/[0.08] p-2.5 text-slate-300 transition hover:border-[var(--portal-accent)]/40 hover:text-[var(--portal-accent)]"
                            aria-label="Notifications"
                        >
                            <Bell size={18} />
                            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-rose-400 ring-2 ring-[#0D1827]" />
                        </Link>

                        <Link
                            href="/client/profile"
                            className="flex items-center gap-2 rounded-xl border border-white/[0.08] p-1.5 pr-3 transition hover:border-[var(--portal-accent)]/40"
                        >
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--portal-accent)]/15 text-[11px] font-semibold text-[var(--portal-accent)]">
                                {initials}
                            </div>
                            <span className="hidden text-xs text-slate-300 sm:block">
                                My Account
                            </span>
                        </Link>
                    </div>
                </header>

                <main className="mx-auto w-full max-w-[1600px] px-4 py-7 sm:px-7 lg:px-9 lg:py-9">
                    {children}
                </main>

                <footer className="border-t border-white/[0.06] px-5 py-5 text-center text-[10px] tracking-wide text-slate-600">
                    © 2026 Builders CONSULTING GROUP · CLIENT PORTAL DEMO
                </footer>
            </div>

            {/* Logout confirmation modal */}
            {logoutOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
                    <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#142236] p-6 shadow-2xl">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-500/10 text-rose-400">
                            <LogOut size={21} />
                        </div>

                        <h3 className="mt-5 text-lg font-semibold text-white">
                            Sign out of your account?
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-slate-400">
                            You will need to log in again to access your client workspace.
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
