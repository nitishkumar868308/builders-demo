
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
    ArrowUpRight,
    Building2,
    CalendarDays,
    Check,
    Clock3,
    Download,
    FileText,
    Heart,
    MapPin,
    MessageSquare,
    Search,
    SlidersHorizontal,
    Eye,
    Bell,
    X,
} from "lucide-react";
import toast from "react-hot-toast";
import {
    properties,
    demoEnquiries,
    demoVisits,
    demoDocuments,
    demoNotifications,
} from "@/lib/portal-data";

type PageType =
    | "properties"
    | "enquiries"
    | "saved"
    | "visits"
    | "documents"
    | "notifications";

const savedKey = "Builders-client-saved-properties";
const readKey = "Builders-client-read-notifications";

const pageInfo: Record<PageType, { eyebrow: string; title: string; description: string }> = {
    properties: {
        eyebrow: "PROPERTY COLLECTION",
        title: "Explore Properties",
        description: "Discover the illustrative developments and property concepts in your workspace.",
    },
    enquiries: {
        eyebrow: "YOUR COMMUNICATIONS",
        title: "My Enquiries",
        description: "Keep track of your property questions, requests and consultation discussions.",
    },
    saved: {
        eyebrow: "YOUR SHORTLIST",
        title: "Saved Properties",
        description: "Your selected properties, collected in one convenient place.",
    },
    visits: {
        eyebrow: "PROPERTY VIEWINGS",
        title: "My Site Visits",
        description: "Review your scheduled visits and manage your property viewing requests.",
    },
    documents: {
        eyebrow: "YOUR FILE LIBRARY",
        title: "My Documents",
        description: "Access the illustrative documents associated with your client workspace.",
    },
    notifications: {
        eyebrow: "UPDATES & ACTIVITY",
        title: "Notifications",
        description: "Stay informed about updates, enquiry activity and property visit reminders.",
    },
};

export default function PortalDataPage({ type }: { type: PageType }) {
    const [saved, setSaved] = useState<string[]>([]);
    const [read, setRead] = useState<string[]>([]);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        try {
            const storedSaved = localStorage.getItem(savedKey);
            const storedRead = localStorage.getItem(readKey);

            setSaved(
                storedSaved
                    ? JSON.parse(storedSaved)
                    : ["PROP-001", "PROP-003"]
            );

            setRead(storedRead ? JSON.parse(storedRead) : ["NOT-003"]);
        } catch {
            setSaved(["PROP-001", "PROP-003"]);
            setRead(["NOT-003"]);
        }

        setLoaded(true);
    }, []);

    const toggleSaved = (id: string) => {
        const updated = saved.includes(id)
            ? saved.filter((item) => item !== id)
            : [...saved, id];

        setSaved(updated);
        localStorage.setItem(savedKey, JSON.stringify(updated));

        toast.success(
            saved.includes(id)
                ? "Property removed from saved list."
                : "Property added to saved list."
        );
    };

    const markRead = (id: string) => {
        const updated = [...new Set([...read, id])];
        setRead(updated);
        localStorage.setItem(readKey, JSON.stringify(updated));
        toast.success("Notification marked as read.");
    };

    const markAllRead = () => {
        const allIds = demoNotifications.map((item) => item.id);
        setRead(allIds);
        localStorage.setItem(readKey, JSON.stringify(allIds));
        toast.success("All notifications marked as read.");
    };

    const filteredProperties = useMemo(() => {
        const source = type === "saved"
            ? properties.filter((item) => saved.includes(item.id))
            : properties;

        return source.filter((item) => {
            const matchesSearch = `${item.name} ${item.location} ${item.type}`
                .toLowerCase()
                .includes(search.toLowerCase());

            const matchesFilter =
                filter === "All" || item.type === filter;

            return matchesSearch && matchesFilter;
        });
    }, [type, saved, search, filter]);

    const info = pageInfo[type];

    if (!loaded) {
        return (
            <div className="flex min-h-[300px] items-center justify-center">
                <div className="h-9 w-9 animate-spin rounded-full border-2 border-white/10 border-t-[var(--portal-accent)]" />
            </div>
        );
    }

    return (
        <div className="space-y-7">
            {/* Page heading */}
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div>
                    <p className="text-[10px] font-semibold tracking-[0.2em] text-[var(--portal-accent)]">
                        {info.eyebrow}
                    </p>
                    <h1 className="mt-3 font-display text-3xl text-[#F7F4EE] sm:text-4xl">
                        {info.title}
                    </h1>
                    <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
                        {info.description}
                    </p>
                </div>

                {type === "properties" && (
                    <Link
                        href="/client/enquiries"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--portal-accent)] px-5 py-3 text-xs font-bold text-[#14263D] hover:brightness-110"
                    >
                        Make an Enquiry <ArrowUpRight size={15} />
                    </Link>
                )}

                {type === "notifications" && (
                    <button
                        onClick={markAllRead}
                        className="rounded-xl border border-white/10 px-4 py-3 text-xs font-medium text-slate-300 hover:border-[var(--portal-accent)]/40 hover:text-[var(--portal-accent)]"
                    >
                        Mark all as read
                    </button>
                )}
            </div>

            {/* Properties */}
            {(type === "properties" || type === "saved") && (
                <>
                    <div className="flex flex-col gap-3 rounded-2xl border border-white/[0.07] bg-[#111F30] p-4 sm:flex-row">
                        <div className="flex flex-1 items-center gap-3 rounded-xl border border-white/[0.08] bg-[#0D1827] px-4">
                            <Search size={17} className="text-slate-500" />
                            <input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search by property or location..."
                                className="w-full bg-transparent py-3.5 text-xs text-white outline-none placeholder:text-slate-500"
                            />
                        </div>

                        <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#0D1827] px-3">
                            <SlidersHorizontal size={15} className="text-[var(--portal-accent)]" />
                            <select
                                value={filter}
                                onChange={(e) => setFilter(e.target.value)}
                                className="w-full bg-transparent py-3.5 text-xs text-slate-300 outline-none"
                            >
                                <option className="bg-[#142236]" value="All">All property types</option>
                                <option className="bg-[#142236]" value="Luxury Apartments">Luxury Apartments</option>
                                <option className="bg-[#142236]" value="Luxury Villas">Luxury Villas</option>
                                <option className="bg-[#142236]" value="Residential Apartments">Residential Apartments</option>
                                <option className="bg-[#142236]" value="Premium Estate">Premium Estate</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <p className="text-xs text-slate-400">
                            {filteredProperties.length} properties displayed
                        </p>
                        <span className="text-[9px] tracking-wider text-slate-600">
                            ILLUSTRATIVE DEMO LISTINGS
                        </span>
                    </div>

                    {filteredProperties.length ? (
                        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                            {filteredProperties.map((property) => (
                                <article
                                    key={property.id}
                                    className="group overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111F30] transition hover:-translate-y-1 hover:border-[var(--portal-accent)]/40"
                                >
                                    <div className="relative overflow-hidden">
                                        <img
                                            src={property.image}
                                            alt={property.name}
                                            className="h-56 w-full object-cover transition duration-700 group-hover:scale-105"
                                        />

                                        <span className="absolute left-4 top-4 rounded-full bg-[#0B1421]/80 px-3 py-1.5 text-[9px] font-semibold tracking-wider text-[var(--portal-accent)] backdrop-blur">
                                            {property.status.toUpperCase()}
                                        </span>

                                        <button
                                            onClick={() => toggleSaved(property.id)}
                                            aria-label="Toggle saved property"
                                            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#0B1421]/70 text-white backdrop-blur transition hover:text-rose-400"
                                        >
                                            <Heart
                                                size={18}
                                                fill={saved.includes(property.id) ? "currentColor" : "none"}
                                                className={saved.includes(property.id) ? "text-rose-400" : ""}
                                            />
                                        </button>

                                        <div className="absolute bottom-4 right-4 rounded-lg bg-[#0B1421]/85 px-3 py-2 text-xs font-bold text-[var(--portal-accent)] backdrop-blur">
                                            {property.price}
                                        </div>
                                    </div>

                                    <div className="p-5">
                                        <p className="text-[9px] font-semibold tracking-widest text-[var(--portal-accent)]">
                                            {property.type.toUpperCase()}
                                        </p>

                                        <h3 className="mt-2 font-display text-xl text-white">
                                            {property.name}
                                        </h3>

                                        <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-400">
                                            <MapPin size={13} /> {property.location}
                                        </p>

                                        <p className="mt-3 line-clamp-2 text-xs leading-6 text-slate-500">
                                            {property.description}
                                        </p>

                                        <div className="mt-4 flex flex-wrap gap-3 border-t border-white/[0.07] pt-4 text-[10px] text-slate-400">
                                            <span>{property.bedrooms} Bedrooms</span>
                                            <span>{property.bathrooms} Bathrooms</span>
                                            <span>{property.area}</span>
                                        </div>

                                        <button
                                            onClick={() => toast.success("Demo property details selected.")}
                                            className="mt-5 flex w-full items-center justify-between rounded-xl border border-white/10 px-4 py-3 text-xs font-semibold text-slate-200 transition hover:border-[var(--portal-accent)]/40 hover:text-[var(--portal-accent)]"
                                        >
                                            View Details <ArrowUpRight size={15} />
                                        </button>
                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-2xl border border-dashed border-white/10 bg-[#111F30] px-6 py-16 text-center">
                            <Building2 className="mx-auto text-slate-500" size={32} />
                            <h3 className="mt-4 text-lg font-semibold text-white">
                                {type === "saved" ? "No saved properties yet" : "No properties found"}
                            </h3>
                            <p className="mt-2 text-sm text-slate-500">
                                {type === "saved"
                                    ? "Explore properties and add your favourites to this list."
                                    : "Try changing your search or property type filter."}
                            </p>
                            {type === "saved" && (
                                <Link
                                    href="/client/properties"
                                    className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[var(--portal-accent)]"
                                >
                                    Explore properties <ArrowUpRight size={14} />
                                </Link>
                            )}
                        </div>
                    )}
                </>
            )}

            {/* Enquiries */}
            {type === "enquiries" && (
                <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111F30]">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] p-5">
                        <div>
                            <h2 className="text-sm font-semibold text-white">Enquiry History</h2>
                            <p className="mt-1 text-xs text-slate-500">Your recent property communications.</p>
                        </div>
                        <span className="rounded-full bg-[var(--portal-accent)]/10 px-3 py-1.5 text-[10px] text-[var(--portal-accent)]">
                            {demoEnquiries.length} Demo Records
                        </span>
                    </div>

                    <div className="divide-y divide-white/[0.06]">
                        {demoEnquiries.map((item) => (
                            <div key={item.id} className="p-5 transition hover:bg-white/[0.02]">
                                <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
                                    <div>
                                        <p className="text-[10px] tracking-wider text-slate-500">
                                            {item.id} · {item.date}
                                        </p>
                                        <h3 className="mt-2 text-sm font-semibold text-white">
                                            {item.subject}
                                        </h3>
                                        <p className="mt-1 text-xs text-[var(--portal-accent)]">
                                            {item.property}
                                        </p>
                                        <p className="mt-3 max-w-2xl text-xs leading-6 text-slate-400">
                                            {item.message}
                                        </p>
                                    </div>

                                    <span className={`w-fit shrink-0 rounded-full px-3 py-1.5 text-[10px] font-semibold ${item.status === "Completed"
                                            ? "bg-emerald-500/10 text-emerald-400"
                                            : item.status === "In Discussion"
                                                ? "bg-blue-500/10 text-blue-400"
                                                : "bg-amber-500/10 text-amber-400"
                                        }`}>
                                        {item.status}
                                    </span>
                                </div>

                                <div className="mt-5 flex flex-wrap items-center gap-2">
                                    <span className="rounded-lg bg-white/[0.04] px-3 py-2 text-[10px] text-slate-400">
                                        <Clock3 className="mr-1 inline" size={12} />
                                        Submitted {item.date}
                                    </span>
                                    <button
                                        onClick={() => toast.success("Demo enquiry details opened.")}
                                        className="rounded-lg border border-white/10 px-3 py-2 text-[10px] text-slate-300 hover:border-[var(--portal-accent)]/40 hover:text-[var(--portal-accent)]"
                                    >
                                        View details
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Visits */}
            {type === "visits" && (
                <div className="grid gap-5 lg:grid-cols-2">
                    {demoVisits.map((visit) => (
                        <article key={visit.id} className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111F30]">
                            <img
                                src={visit.image}
                                alt={visit.property}
                                className="h-52 w-full object-cover"
                            />
                            <div className="p-5">
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] tracking-wider text-[var(--portal-accent)]">
                                        {visit.id}
                                    </span>
                                    <span className={`rounded-full px-3 py-1.5 text-[10px] ${visit.status === "Confirmed"
                                            ? "bg-emerald-500/10 text-emerald-400"
                                            : "bg-amber-500/10 text-amber-400"
                                        }`}>
                                        {visit.status}
                                    </span>
                                </div>

                                <h3 className="mt-3 font-display text-xl text-white">
                                    {visit.property}
                                </h3>
                                <p className="mt-2 flex items-center gap-2 text-xs text-slate-400">
                                    <MapPin size={14} /> {visit.location}
                                </p>

                                <div className="mt-5 grid grid-cols-2 gap-3">
                                    <div className="rounded-xl bg-[#17283B] p-3">
                                        <p className="text-[9px] text-slate-500">VISIT DATE</p>
                                        <p className="mt-2 text-xs text-white">{visit.date}</p>
                                    </div>
                                    <div className="rounded-xl bg-[#17283B] p-3">
                                        <p className="text-[9px] text-slate-500">VISIT TIME</p>
                                        <p className="mt-2 text-xs text-white">{visit.time}</p>
                                    </div>
                                </div>

                                <button
                                    onClick={() => toast.success("Demo visit action selected.")}
                                    className="mt-5 w-full rounded-xl border border-white/10 py-3 text-xs font-semibold text-slate-300 hover:border-[var(--portal-accent)]/40 hover:text-[var(--portal-accent)]"
                                >
                                    View Visit Details
                                </button>
                            </div>
                        </article>
                    ))}

                    <div className="flex min-h-[230px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-[#111F30] p-6 text-center">
                        <CalendarDays size={28} className="text-[var(--portal-accent)]" />
                        <h3 className="mt-4 text-sm font-semibold text-white">
                            Plan Another Visit
                        </h3>
                        <p className="mt-2 max-w-xs text-xs leading-5 text-slate-500">
                            Select a property and request a viewing through your demo workspace.
                        </p>
                        <button
                            onClick={() => toast.success("Demo visit request action selected.")}
                            className="mt-5 rounded-xl bg-[var(--portal-accent)] px-5 py-3 text-xs font-bold text-[#14263D]"
                        >
                            Request a Site Visit
                        </button>
                    </div>
                </div>
            )}

            {/* Documents */}
            {type === "documents" && (
                <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111F30]">
                    <div className="border-b border-white/[0.07] p-5">
                        <h2 className="text-sm font-semibold text-white">Available Documents</h2>
                        <p className="mt-1 text-xs text-slate-500">Illustrative file records for the client portal.</p>
                    </div>

                    <div className="divide-y divide-white/[0.06]">
                        {demoDocuments.map((doc) => (
                            <div key={doc.id} className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
                                <div className="flex items-center gap-4">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-rose-500/10 text-rose-400">
                                        <FileText size={21} />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-semibold text-white">{doc.name}</h3>
                                        <p className="mt-1 text-xs text-slate-500">
                                            {doc.category} · {doc.date} · {doc.format}
                                        </p>
                                    </div>
                                </div>

                                <button
                                    onClick={() => toast("Demo document only. No actual file is attached.", { icon: "ℹ️" })}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-xs font-semibold text-slate-300 hover:border-[var(--portal-accent)]/40 hover:text-[var(--portal-accent)]"
                                >
                                    <Download size={15} /> Download
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Notifications */}
            {type === "notifications" && (
                <div className="space-y-3">
                    {demoNotifications.map((item) => {
                        const isRead = read.includes(item.id);

                        return (
                            <div
                                key={item.id}
                                className={`flex flex-col gap-4 rounded-2xl border p-5 transition sm:flex-row sm:items-center ${isRead
                                        ? "border-white/[0.07] bg-[#111F30]"
                                        : "border-[var(--portal-accent)]/25 bg-[#17283B]"
                                    }`}
                            >
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--portal-accent)]/10 text-[var(--portal-accent)]">
                                    {item.category === "Visit" ? (
                                        <CalendarDays size={20} />
                                    ) : item.category === "Enquiry" ? (
                                        <MessageSquare size={20} />
                                    ) : (
                                        <Bell size={20} />
                                    )}
                                </div>

                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h3 className="text-sm font-semibold text-white">
                                            {item.title}
                                        </h3>
                                        {!isRead && (
                                            <span className="rounded-full bg-rose-500/10 px-2 py-1 text-[9px] font-semibold text-rose-400">
                                                NEW
                                            </span>
                                        )}
                                    </div>
                                    <p className="mt-2 text-xs leading-6 text-slate-400">
                                        {item.description}
                                    </p>
                                    <p className="mt-2 text-[10px] text-slate-600">
                                        {item.date} · {item.category}
                                    </p>
                                </div>

                                {!isRead && (
                                    <button
                                        onClick={() => markRead(item.id)}
                                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 px-3 py-2.5 text-[10px] text-slate-300 hover:border-[var(--portal-accent)]/40 hover:text-[var(--portal-accent)]"
                                    >
                                        <Check size={13} /> Mark as read
                                    </button>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}

            <p className="text-center text-[9px] tracking-widest text-slate-600">
                Builders CLIENT PORTAL · ILLUSTRATIVE DEMO DATA
            </p>
        </div>
    );
}
