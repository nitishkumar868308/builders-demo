
"use client";

import Link from "next/link";
import {
    Activity,
    ArrowDownRight,
    ArrowRight,
    ArrowUpRight,
    Building2,
    CalendarDays,
    CheckCircle2,
    Clock3,
    Eye,
    MessageSquare,
    MoreHorizontal,
    Plus,
    TrendingUp,
    Users,
    Wallet,
} from "lucide-react";
import {
    adminStats,
    adminProperties,
    adminEnquiries,
    adminVisits,
    adminActivities,
    adminMonthlyPerformance,
} from "@/lib/admin-data";

const statIcons = {
    properties: Building2,
    enquiries: MessageSquare,
    clients: Users,
    visits: CalendarDays,
};

export default function AdminDashboardPage() {
    const maxEnquiries = Math.max(
        ...adminMonthlyPerformance.map((item) => item.enquiries)
    );

    return (
        <div className="space-y-8">
            {/* Header */}
            <section className="flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
                <div>
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--admin-accent)]/20 bg-[var(--admin-accent)]/[0.08] px-3 py-1.5">
                        <Activity size={13} className="text-[var(--admin-accent)]" />
                        <span className="text-[9px] font-semibold tracking-[0.17em] text-[var(--admin-accent)]">
                            ADMINISTRATION OVERVIEW
                        </span>
                    </div>

                    <h1 className="font-display text-3xl font-medium tracking-tight text-[#F7F4EE] sm:text-4xl">
                        Good morning, Daniel<span className="text-[var(--admin-accent)]">.</span>
                    </h1>

                    <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
                        Here is what is happening across your property workspace.
                        Review activity, manage enquiries and keep operations moving.
                    </p>
                </div>

                <div className="flex flex-wrap gap-3">
                    <Link
                        href="/admin/enquiries"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-xs font-semibold text-slate-300 transition hover:border-[var(--admin-accent)]/40 hover:text-[var(--admin-accent)]"
                    >
                        <MessageSquare size={15} /> View Enquiries
                    </Link>
                    <Link
                        href="/admin/properties"
                        className="inline-flex items-center gap-2 rounded-xl bg-[var(--admin-accent)] px-4 py-3 text-xs font-bold text-[#14263D] transition hover:brightness-110"
                    >
                        <Plus size={15} /> Add Property
                    </Link>
                </div>
            </section>

            {/* Summary cards */}
            <section>
                <div className="mb-4 flex items-center justify-between">
                    <div>
                        <p className="text-[9px] font-semibold tracking-[0.18em] text-[var(--admin-accent)]">
                            BUSINESS SNAPSHOT
                        </p>
                        <h2 className="mt-2 font-display text-xl text-white">
                            Workspace Overview
                        </h2>
                    </div>
                    <span className="text-[9px] tracking-wider text-slate-600">
                        ILLUSTRATIVE DATA
                    </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
                    {adminStats.map((stat) => {
                        const Icon = statIcons[stat.icon as keyof typeof statIcons];

                        return (
                            <div
                                key={stat.label}
                                className="group rounded-2xl border border-white/[0.07] bg-[#111F30] p-5 transition hover:border-[var(--admin-accent)]/30"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--admin-accent)]/10 text-[var(--admin-accent)]">
                                        <Icon size={20} />
                                    </div>
                                    <button
                                        aria-label={`More about ${stat.label}`}
                                        className="rounded-lg p-1.5 text-slate-600 transition hover:bg-white/5 hover:text-white"
                                    >
                                        <MoreHorizontal size={18} />
                                    </button>
                                </div>

                                <p className="mt-5 text-xs text-slate-500">
                                    {stat.label}
                                </p>

                                <div className="mt-2 flex flex-wrap items-end justify-between gap-2">
                                    <h3 className="font-display text-3xl text-white">
                                        {stat.value}
                                    </h3>
                                    <span className="mb-1 inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-1 text-[9px] font-semibold text-emerald-400">
                                        <TrendingUp size={11} /> {stat.change}
                                    </span>
                                </div>

                                <p className="mt-3 text-[10px] text-slate-600">
                                    {stat.detail}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Analytics */}
            <section className="grid gap-6 xl:grid-cols-[1.55fr_0.85fr]">
                <div className="rounded-2xl border border-white/[0.07] bg-[#111F30] p-5 sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                            <p className="text-[9px] tracking-[0.17em] text-[var(--admin-accent)]">
                                PERFORMANCE OVERVIEW
                            </p>
                            <h2 className="mt-2 font-display text-xl text-white">
                                Enquiry Activity
                            </h2>
                            <p className="mt-1 text-xs text-slate-500">
                                Monthly enquiry volume · July–December
                            </p>
                        </div>

                        <span className="rounded-lg border border-white/10 bg-[#0D1827] px-3 py-2 text-[10px] text-slate-400">
                            Last 6 months
                        </span>
                    </div>

                    <div className="mt-8 flex items-end gap-3">
                        <p className="font-display text-4xl text-white">331</p>
                        <span className="mb-1 inline-flex items-center gap-1 text-[10px] text-emerald-400">
                            <ArrowUpRight size={13} /> 14.8%
                        </span>
                        <span className="mb-1 text-[10px] text-slate-600">
                            Demo enquiry total
                        </span>
                    </div>

                    <div className="mt-8 flex h-[220px] items-end justify-between gap-3 border-b border-white/[0.08] pb-2">
                        {adminMonthlyPerformance.map((item) => {
                            const height = (item.enquiries / maxEnquiries) * 100;

                            return (
                                <div
                                    key={item.month}
                                    className="flex h-full flex-1 flex-col items-center justify-end gap-3"
                                >
                                    <span className="text-[9px] text-slate-500">
                                        {item.enquiries}
                                    </span>
                                    <div className="flex h-[165px] w-full max-w-12 items-end overflow-hidden rounded-t-lg bg-[#1B2A3D]">
                                        <div
                                            className="w-full rounded-t-lg bg-[var(--admin-accent)] transition-all duration-500"
                                            style={{ height: `${height}%` }}
                                        />
                                    </div>
                                    <span className="text-[10px] text-slate-500">
                                        {item.month}
                                    </span>
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-5">
                        <span className="inline-flex items-center gap-2 text-[10px] text-slate-400">
                            <span className="h-2 w-2 rounded-sm bg-[var(--admin-accent)]" />
                            Enquiries
                        </span>
                        <span className="inline-flex items-center gap-2 text-[10px] text-slate-400">
                            <span className="h-2 w-2 rounded-sm bg-[#40566E]" />
                            Site visits are listed separately
                        </span>
                    </div>
                </div>

                {/* Property distribution */}
                <div className="rounded-2xl border border-white/[0.07] bg-[#111F30] p-5 sm:p-6">
                    <div>
                        <p className="text-[9px] tracking-[0.17em] text-[var(--admin-accent)]">
                            LISTING PORTFOLIO
                        </p>
                        <h2 className="mt-2 font-display text-xl text-white">
                            Property Overview
                        </h2>
                        <p className="mt-1 text-xs text-slate-500">
                            Illustrative listing distribution
                        </p>
                    </div>

                    <div className="mx-auto mt-8 flex h-44 w-44 items-center justify-center rounded-full"
                        style={{
                            background: "conic-gradient(#C6A36B 0deg 140deg, #4E9A78 140deg 230deg, #6D9FE8 230deg 300deg, #A78BFA 300deg 360deg)",
                        }}
                    >
                        <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-[#111F30]">
                            <span className="font-display text-3xl text-white">48</span>
                            <span className="mt-1 text-[9px] tracking-wider text-slate-500">
                                TOTAL LISTINGS
                            </span>
                        </div>
                    </div>

                    <div className="mt-8 space-y-4">
                        {[
                            { label: "Apartments", count: 18, color: "#C6A36B" },
                            { label: "Villas", count: 12, color: "#4E9A78" },
                            { label: "Residential", count: 10, color: "#6D9FE8" },
                            { label: "Estates & Other", count: 8, color: "#A78BFA" },
                        ].map((item) => (
                            <div key={item.label} className="flex items-center justify-between">
                                <div className="flex items-center gap-2.5">
                                    <span
                                        className="h-2.5 w-2.5 rounded-sm"
                                        style={{ backgroundColor: item.color }}
                                    />
                                    <span className="text-xs text-slate-400">
                                        {item.label}
                                    </span>
                                </div>
                                <span className="text-xs font-semibold text-white">
                                    {item.count}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Enquiries and visits */}
            <section className="grid gap-6 2xl:grid-cols-[1.35fr_0.85fr]">
                <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111F30]">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] p-5 sm:p-6">
                        <div>
                            <p className="text-[9px] tracking-[0.17em] text-[var(--admin-accent)]">
                                CLIENT RELATIONS
                            </p>
                            <h2 className="mt-2 font-display text-xl text-white">
                                Recent Enquiries
                            </h2>
                        </div>

                        <Link
                            href="/admin/enquiries"
                            className="inline-flex items-center gap-2 text-[10px] font-semibold text-[var(--admin-accent)] hover:underline"
                        >
                            View all <ArrowUpRight size={14} />
                        </Link>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[650px] text-left">
                            <thead>
                                <tr className="border-b border-white/[0.06] text-[9px] tracking-wider text-slate-500">
                                    <th className="px-5 py-4 font-medium">CLIENT</th>
                                    <th className="px-5 py-4 font-medium">PROPERTY</th>
                                    <th className="px-5 py-4 font-medium">DATE</th>
                                    <th className="px-5 py-4 font-medium">STATUS</th>
                                </tr>
                            </thead>
                            <tbody>
                                {adminEnquiries.slice(0, 4).map((item) => (
                                    <tr
                                        key={item.id}
                                        className="border-b border-white/[0.05] last:border-0 transition hover:bg-white/[0.02]"
                                    >
                                        <td className="px-5 py-4">
                                            <p className="text-xs font-semibold text-slate-200">
                                                {item.client}
                                            </p>
                                            <p className="mt-1 text-[10px] text-slate-600">
                                                {item.id}
                                            </p>
                                        </td>
                                        <td className="px-5 py-4">
                                            <p className="max-w-[170px] truncate text-xs text-slate-400">
                                                {item.property}
                                            </p>
                                            <p className="mt-1 text-[10px] text-slate-600">
                                                {item.type}
                                            </p>
                                        </td>
                                        <td className="px-5 py-4 text-[10px] text-slate-500">
                                            {item.date}
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className={`whitespace-nowrap rounded-full px-2.5 py-1.5 text-[9px] font-semibold ${item.status === "New"
                                                    ? "bg-amber-500/10 text-amber-400"
                                                    : item.status === "In Progress"
                                                        ? "bg-blue-500/10 text-blue-400"
                                                        : item.status === "Responded"
                                                            ? "bg-emerald-500/10 text-emerald-400"
                                                            : "bg-slate-500/10 text-slate-400"
                                                }`}>
                                                {item.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Visits */}
                <div className="rounded-2xl border border-white/[0.07] bg-[#111F30] p-5 sm:p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-[9px] tracking-[0.17em] text-[var(--admin-accent)]">
                                SCHEDULE
                            </p>
                            <h2 className="mt-2 font-display text-xl text-white">
                                Upcoming Visits
                            </h2>
                        </div>
                        <CalendarDays size={20} className="text-[var(--admin-accent)]" />
                    </div>

                    <div className="mt-6 space-y-4">
                        {adminVisits.map((visit) => (
                            <div
                                key={visit.id}
                                className="rounded-xl border border-white/[0.06] bg-[#16263A] p-4"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <p className="text-[9px] tracking-wider text-[var(--admin-accent)]">
                                            {visit.id}
                                        </p>
                                        <h3 className="mt-2 text-xs font-semibold text-white">
                                            {visit.property}
                                        </h3>
                                        <p className="mt-1 text-[10px] text-slate-500">
                                            {visit.client}
                                        </p>
                                    </div>
                                    <span className={`rounded-full px-2 py-1 text-[9px] ${visit.status === "Confirmed"
                                            ? "bg-emerald-500/10 text-emerald-400"
                                            : "bg-amber-500/10 text-amber-400"
                                        }`}>
                                        {visit.status}
                                    </span>
                                </div>

                                <div className="mt-4 flex flex-wrap gap-4 border-t border-white/[0.06] pt-3">
                                    <span className="inline-flex items-center gap-1.5 text-[10px] text-slate-400">
                                        <CalendarDays size={12} /> {visit.date}
                                    </span>
                                    <span className="inline-flex items-center gap-1.5 text-[10px] text-slate-400">
                                        <Clock3 size={12} /> {visit.time}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <Link
                        href="/admin/visits"
                        className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-white/10 py-3 text-[10px] font-semibold text-slate-300 transition hover:border-[var(--admin-accent)]/40 hover:text-[var(--admin-accent)]"
                    >
                        Manage all visits <ArrowRight size={14} />
                    </Link>
                </div>
            </section>

            {/* Properties and activity */}
            <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
                <div className="rounded-2xl border border-white/[0.07] bg-[#111F30] p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-3">
                        <div>
                            <p className="text-[9px] tracking-[0.17em] text-[var(--admin-accent)]">
                                PROPERTY MANAGEMENT
                            </p>
                            <h2 className="mt-2 font-display text-xl text-white">
                                Recent Listings
                            </h2>
                        </div>
                        <Link
                            href="/admin/properties"
                            className="text-[10px] font-semibold text-[var(--admin-accent)] hover:underline"
                        >
                            Manage properties
                        </Link>
                    </div>

                    <div className="mt-5 space-y-3">
                        {adminProperties.slice(0, 3).map((property) => (
                            <div
                                key={property.id}
                                className="flex items-center gap-4 rounded-xl border border-white/[0.06] bg-[#16263A] p-3"
                            >
                                <img
                                    src={property.image}
                                    alt={property.name}
                                    className="h-16 w-20 shrink-0 rounded-lg object-cover"
                                />

                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-xs font-semibold text-white">
                                        {property.name}
                                    </p>
                                    <p className="mt-1 truncate text-[10px] text-slate-500">
                                        {property.location}
                                    </p>
                                    <p className="mt-2 text-[10px] font-semibold text-[var(--admin-accent)]">
                                        {property.price}
                                    </p>
                                </div>

                                <div className="hidden text-right sm:block">
                                    <span className={`rounded-full px-2.5 py-1.5 text-[9px] ${property.status === "Published"
                                            ? "bg-emerald-500/10 text-emerald-400"
                                            : "bg-amber-500/10 text-amber-400"
                                        }`}>
                                        {property.status}
                                    </span>
                                    <p className="mt-2 text-[9px] text-slate-600">
                                        {property.enquiries} enquiries
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Activity */}
                <div className="rounded-2xl border border-white/[0.07] bg-[#111F30] p-5 sm:p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-[9px] tracking-[0.17em] text-[var(--admin-accent)]">
                                WORKSPACE LOG
                            </p>
                            <h2 className="mt-2 font-display text-xl text-white">
                                Recent Activity
                            </h2>
                        </div>
                        <Activity size={19} className="text-[var(--admin-accent)]" />
                    </div>

                    <div className="mt-6 space-y-5">
                        {adminActivities.map((activity, index) => (
                            <div key={activity.id} className="flex gap-3">
                                <div className="flex flex-col items-center">
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--admin-accent)]/10 text-[var(--admin-accent)]">
                                        {activity.type === "enquiry" ? (
                                            <MessageSquare size={15} />
                                        ) : activity.type === "visit" ? (
                                            <CalendarDays size={15} />
                                        ) : activity.type === "client" ? (
                                            <Users size={15} />
                                        ) : (
                                            <Building2 size={15} />
                                        )}
                                    </div>
                                    {index !== adminActivities.length - 1 && (
                                        <div className="mt-2 h-5 w-px bg-white/10" />
                                    )}
                                </div>

                                <div className="min-w-0 flex-1">
                                    <p className="text-xs font-semibold text-slate-200">
                                        {activity.title}
                                    </p>
                                    <p className="mt-1 text-[10px] leading-5 text-slate-500">
                                        {activity.description}
                                    </p>
                                    <p className="mt-2 text-[9px] text-slate-600">
                                        {activity.time}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <p className="text-center text-[9px] tracking-[0.15em] text-slate-700">
                ALL STATISTICS, CLIENTS, LISTINGS AND ACTIVITY SHOWN ARE ILLUSTRATIVE DEMO DATA
            </p>
        </div>
    );
}
