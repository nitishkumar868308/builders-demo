
"use client";

import Link from "next/link";
import {
    ArrowRight,
    ArrowUpRight,
    Building2,
    CalendarDays,
    CheckCircle2,
    Clock3,
    Heart,
    MapPin,
    MessageSquare,
    Plus,
    Sparkles,
    TrendingUp,
} from "lucide-react";
import { motion } from "framer-motion";
import PortalStatCard from "@/components/portal-stat-card";
import {
    properties,
    demoEnquiries,
    demoVisits,
    demoActivity,
} from "@/lib/portal-data";

export default function ClientDashboard() {
    const featured = properties[0];

    return (
        <div className="space-y-8">
            {/* Welcome */}
            <section className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
                <div>
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--portal-accent)]/20 bg-[var(--portal-accent)]/10 px-3 py-1.5">
                        <Sparkles size={13} className="text-[var(--portal-accent)]" />
                        <span className="text-[9px] font-semibold tracking-[0.16em] text-[var(--portal-accent)]">
                            YOUR PERSONAL PROPERTY SPACE
                        </span>
                    </div>

                    <h1 className="font-display text-3xl font-medium tracking-tight text-[#F7F4EE] sm:text-4xl">
                        Good morning, James<span className="text-[var(--portal-accent)]">.</span>
                    </h1>

                    <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">
                        Welcome back to your Builders workspace. Keep track of your
                        property interests, enquiries and upcoming visits.
                    </p>
                </div>

                <Link
                    href="/client/properties"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--portal-accent)] px-5 py-3.5 text-xs font-bold text-[#152337] transition hover:brightness-110"
                >
                    Explore Properties <ArrowUpRight size={16} />
                </Link>
            </section>

            {/* Featured property */}
            <motion.section
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="relative isolate min-h-[330px] overflow-hidden rounded-3xl border border-white/10 bg-[#17283B]"
            >
                <img
                    src={featured.image}
                    alt="Illustrative residential development"
                    className="absolute inset-0 -z-20 h-full w-full object-cover"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0A1421] via-[#0A1421]/85 to-[#0A1421]/15" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0A1421]/70 via-transparent to-transparent" />

                <div className="flex min-h-[330px] flex-col justify-between p-6 sm:p-9 lg:p-11">
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-[var(--portal-accent)]/40 bg-black/25 px-3 py-1.5 text-[9px] font-semibold tracking-[0.17em] text-[var(--portal-accent)] backdrop-blur-md">
                            FEATURED DEVELOPMENT
                        </span>
                        <span className="rounded-full border border-white/15 bg-black/25 px-3 py-1.5 text-[9px] text-white/80 backdrop-blur-md">
                            ILLUSTRATIVE DEMO
                        </span>
                    </div>

                    <div className="max-w-xl">
                        <p className="text-xs tracking-[0.16em] text-[var(--portal-accent)]">
                            {featured.location.toUpperCase()}
                        </p>

                        <h2 className="mt-3 font-display text-3xl leading-tight text-white sm:text-4xl lg:text-5xl">
                            Discover a more considered way to live.
                        </h2>

                        <p className="mt-4 max-w-md text-sm leading-7 text-white/70">
                            Explore the Signature Residences concept, designed
                            around contemporary architecture and thoughtful spaces.
                        </p>

                        <div className="mt-6 flex flex-wrap items-center gap-3">
                            <Link
                                href="/client/properties"
                                className="inline-flex items-center gap-2 rounded-xl bg-[var(--portal-accent)] px-5 py-3 text-xs font-bold text-[#14263D] transition hover:brightness-110"
                            >
                                Explore Development <ArrowRight size={15} />
                            </Link>

                            <Link
                                href="/client/visits"
                                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white/10"
                            >
                                Request a Visit
                            </Link>
                        </div>
                    </div>
                </div>
            </motion.section>

            {/* Statistics */}
            <section>
                <div className="mb-5 flex items-center justify-between">
                    <div>
                        <p className="text-[10px] font-semibold tracking-[0.18em] text-[var(--portal-accent)]">
                            YOUR OVERVIEW
                        </p>
                        <h2 className="mt-2 font-display text-2xl text-[#F7F4EE]">
                            Account at a glance
                        </h2>
                    </div>
                    <span className="hidden text-[10px] text-slate-500 sm:block">
                        DEMO ACCOUNT DATA
                    </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <PortalStatCard
                        title="My Enquiries"
                        value="08"
                        description="2 currently awaiting response"
                        icon={MessageSquare}
                    />
                    <PortalStatCard
                        title="Saved Properties"
                        value="05"
                        description="Properties in your shortlist"
                        icon={Heart}
                    />
                    <PortalStatCard
                        title="Site Visits"
                        value="03"
                        description="1 upcoming scheduled visit"
                        icon={CalendarDays}
                    />
                    <PortalStatCard
                        title="Documents"
                        value="04"
                        description="Your available demo documents"
                        icon={Building2}
                    />
                </div>
            </section>

            {/* Main dashboard columns */}
            <section className="grid gap-6 xl:grid-cols-[1.45fr_0.85fr]">
                {/* Enquiry tracking */}
                <div className="rounded-2xl border border-white/[0.07] bg-[#111F30] p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-3">
                        <div>
                            <p className="text-[10px] tracking-[0.16em] text-[var(--portal-accent)]">
                                TRACK YOUR REQUESTS
                            </p>
                            <h2 className="mt-2 font-display text-xl text-white">
                                Recent Enquiries
                            </h2>
                        </div>

                        <Link
                            href="/client/enquiries"
                            className="text-xs font-medium text-[var(--portal-accent)] hover:underline"
                        >
                            View all
                        </Link>
                    </div>

                    <div className="mt-6 space-y-3">
                        {demoEnquiries.slice(0, 3).map((item) => (
                            <div
                                key={item.id}
                                className="rounded-xl border border-white/[0.06] bg-[#16263A] p-4"
                            >
                                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                                    <div className="min-w-0">
                                        <p className="text-[10px] text-slate-500">
                                            {item.id} · {item.date}
                                        </p>
                                        <h3 className="mt-1 text-sm font-semibold text-slate-100">
                                            {item.subject}
                                        </h3>
                                        <p className="mt-1 text-xs text-slate-400">
                                            {item.property}
                                        </p>
                                    </div>

                                    <span className={`w-fit rounded-full px-3 py-1.5 text-[10px] font-semibold ${item.status === "Completed"
                                            ? "bg-emerald-500/10 text-emerald-400"
                                            : item.status === "In Discussion"
                                                ? "bg-blue-500/10 text-blue-400"
                                                : "bg-amber-500/10 text-amber-400"
                                        }`}>
                                        {item.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <Link
                        href="/client/enquiries"
                        className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-white/10 py-3 text-xs font-medium text-slate-300 transition hover:border-[var(--portal-accent)]/40 hover:text-[var(--portal-accent)]"
                    >
                        View enquiry history <ArrowRight size={14} />
                    </Link>
                </div>

                {/* Upcoming visit */}
                <div className="rounded-2xl border border-white/[0.07] bg-[#111F30] p-5 sm:p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-[10px] tracking-[0.16em] text-[var(--portal-accent)]">
                                YOUR CALENDAR
                            </p>
                            <h2 className="mt-2 font-display text-xl text-white">
                                Upcoming Visits
                            </h2>
                        </div>
                        <CalendarDays size={20} className="text-[var(--portal-accent)]" />
                    </div>

                    {demoVisits.map((visit) => (
                        <div
                            key={visit.id}
                            className="mt-5 overflow-hidden rounded-xl border border-white/[0.06] bg-[#16263A]"
                        >
                            <img
                                src={visit.image}
                                alt="Illustrative property"
                                className="h-36 w-full object-cover"
                            />

                            <div className="p-4">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-[9px] font-semibold tracking-widest text-[var(--portal-accent)]">
                                        {visit.id}
                                    </span>
                                    <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[9px] font-semibold text-emerald-400">
                                        {visit.status}
                                    </span>
                                </div>

                                <h3 className="mt-3 text-sm font-semibold text-white">
                                    {visit.property}
                                </h3>

                                <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-400">
                                    <MapPin size={13} /> {visit.location}
                                </p>

                                <div className="mt-4 flex items-center gap-4 border-t border-white/[0.07] pt-4">
                                    <div className="flex items-center gap-1.5 text-xs text-slate-300">
                                        <CalendarDays size={13} className="text-[var(--portal-accent)]" />
                                        {visit.date}
                                    </div>
                                    <div className="flex items-center gap-1.5 text-xs text-slate-300">
                                        <Clock3 size={13} className="text-[var(--portal-accent)]" />
                                        {visit.time}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}

                    <Link
                        href="/client/visits"
                        className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-white/10 py-3 text-xs font-medium text-slate-300 transition hover:border-[var(--portal-accent)]/40 hover:text-[var(--portal-accent)]"
                    >
                        Manage visits <ArrowRight size={14} />
                    </Link>
                </div>
            </section>

            {/* Recommended properties */}
            <section>
                <div className="mb-5 flex items-end justify-between">
                    <div>
                        <p className="text-[10px] tracking-[0.16em] text-[var(--portal-accent)]">
                            CURATED FOR EXPLORATION
                        </p>
                        <h2 className="mt-2 font-display text-2xl text-white">
                            Discover Properties
                        </h2>
                    </div>

                    <Link
                        href="/client/properties"
                        className="hidden items-center gap-2 text-xs font-medium text-[var(--portal-accent)] sm:flex"
                    >
                        Browse all <ArrowUpRight size={15} />
                    </Link>
                </div>

                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {properties.slice(0, 3).map((property) => (
                        <article
                            key={property.id}
                            className="group overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111F30] transition duration-300 hover:-translate-y-1 hover:border-[var(--portal-accent)]/40"
                        >
                            <div className="relative overflow-hidden">
                                <img
                                    src={property.image}
                                    alt={property.name}
                                    className="h-52 w-full object-cover transition duration-700 group-hover:scale-105"
                                />

                                <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#0B1421]/75 px-3 py-1.5 text-[9px] font-semibold tracking-wider text-white backdrop-blur">
                                    DEMO LISTING
                                </span>

                                <span className="absolute bottom-4 right-4 rounded-lg bg-[#0B1421]/80 px-3 py-2 text-xs font-semibold text-[var(--portal-accent)] backdrop-blur">
                                    {property.price}
                                </span>
                            </div>

                            <div className="p-5">
                                <p className="text-[10px] tracking-wider text-[var(--portal-accent)]">
                                    {property.type.toUpperCase()}
                                </p>

                                <h3 className="mt-2 font-display text-xl text-white">
                                    {property.name}
                                </h3>

                                <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-400">
                                    <MapPin size={13} /> {property.location}
                                </p>

                                <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-4 text-[10px] text-slate-400">
                                    <span>{property.bedrooms} Bedrooms</span>
                                    <span>{property.bathrooms} Bathrooms</span>
                                    <span>{property.area}</span>
                                </div>

                                <Link
                                    href="/client/properties"
                                    className="mt-5 flex items-center justify-between rounded-xl border border-white/10 px-4 py-3 text-xs font-semibold text-slate-200 transition hover:border-[var(--portal-accent)]/40 hover:text-[var(--portal-accent)]"
                                >
                                    Explore property <ArrowUpRight size={15} />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            {/* Activity */}
            <section className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
                <div className="rounded-2xl border border-white/[0.07] bg-[#111F30] p-5 sm:p-6">
                    <div className="flex items-center justify-between">
                        <h2 className="font-display text-xl text-white">
                            Recent Activity
                        </h2>
                        <TrendingUp size={19} className="text-[var(--portal-accent)]" />
                    </div>

                    <div className="mt-6 space-y-6">
                        {demoActivity.map((activity, index) => (
                            <div key={activity.id} className="flex gap-4">
                                <div className="relative flex flex-col items-center">
                                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--portal-accent)]/10 text-[var(--portal-accent)]">
                                        {activity.icon === "message" ? (
                                            <MessageSquare size={16} />
                                        ) : activity.icon === "calendar" ? (
                                            <CalendarDays size={16} />
                                        ) : (
                                            <Heart size={16} />
                                        )}
                                    </div>
                                    {index !== demoActivity.length - 1 && (
                                        <div className="mt-2 h-7 w-px bg-white/10" />
                                    )}
                                </div>

                                <div className="flex-1 pb-2">
                                    <p className="text-sm font-medium text-slate-200">
                                        {activity.title}
                                    </p>
                                    <p className="mt-1 text-xs text-slate-400">
                                        {activity.description}
                                    </p>
                                    <p className="mt-2 text-[10px] text-slate-600">
                                        {activity.date}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick actions */}
                <div className="rounded-2xl border border-white/[0.07] bg-[#111F30] p-5 sm:p-6">
                    <h2 className="font-display text-xl text-white">
                        Quick Actions
                    </h2>
                    <p className="mt-2 text-xs text-slate-400">
                        Manage your property journey from one place.
                    </p>

                    <div className="mt-5 space-y-3">
                        {[
                            { title: "Submit an Enquiry", description: "Tell us what you are looking for.", href: "/client/enquiries", icon: Plus },
                            { title: "Request a Site Visit", description: "Arrange a property viewing.", href: "/client/visits", icon: CalendarDays },
                            { title: "View Saved Properties", description: "Return to your shortlist.", href: "/client/saved", icon: Heart },
                        ].map((action) => {
                            const Icon = action.icon;

                            return (
                                <Link
                                    key={action.title}
                                    href={action.href}
                                    className="group flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#16263A] p-4 transition hover:border-[var(--portal-accent)]/40"
                                >
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--portal-accent)]/10 text-[var(--portal-accent)]">
                                        <Icon size={18} />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <p className="text-xs font-semibold text-slate-200">
                                            {action.title}
                                        </p>
                                        <p className="mt-1 text-[10px] text-slate-500">
                                            {action.description}
                                        </p>
                                    </div>

                                    <ArrowUpRight
                                        size={16}
                                        className="text-slate-500 transition group-hover:text-[var(--portal-accent)]"
                                    />
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>

            <p className="text-center text-[9px] tracking-widest text-slate-600">
                ALL DASHBOARD RECORDS AND PROPERTY INFORMATION ARE ILLUSTRATIVE DEMO CONTENT
            </p>
        </div>
    );
}
