
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
    Search,
    SlidersHorizontal,
    ArrowUpRight,
} from "lucide-react";
import { properties } from "@/lib/demo-data";
import PropertyCard from "@/components/property-card";

const types = ["All", "Apartment", "Villa", "Townhouse", "Penthouse"];

export default function PropertiesPage() {
    const [search, setSearch] = useState("");
    const [type, setType] = useState("All");
    const [sort, setSort] = useState("featured");

    const filtered = useMemo(() => {
        let result = [...properties];

        if (type !== "All") {
            result = result.filter(
                (item) => item.type.toLowerCase() === type.toLowerCase()
            );
        }

        if (search.trim()) {
            const query = search.trim().toLowerCase();

            result = result.filter((item) => {
                const searchableText = [
                    item.name,
                    item.location,
                    item.type,
                    item.slug,
                ]
                    .filter(Boolean)
                    .join(" ")
                    .toLowerCase();

                return searchableText.includes(query);
            });
        }

        if (sort === "low") {
            result.sort((a, b) => a.price - b.price);
        }

        if (sort === "high") {
            result.sort((a, b) => b.price - a.price);
        }

        return result;
    }, [search, type, sort]);

    const clearFilters = () => {
        setSearch("");
        setType("All");
        setSort("featured");
    };

    return (
        <main className="min-h-screen bg-[#101B29] text-[#F7F4EE]">
            <section className="relative overflow-hidden border-b border-white/10 bg-[#14263D] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
                <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#C6A36B]/10 blur-3xl" />

                <div className="relative mx-auto max-w-[1440px]">
                    <p className="mb-4 text-[10px] font-semibold tracking-[0.25em] text-[#C6A36B]">
                        FIND YOUR NEXT ADDRESS
                    </p>

                    <h1 className="max-w-3xl font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
                        Properties Designed
                        <span className="block text-[#C6A36B]">
                            Around Your Life.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-xl text-sm leading-7 text-[#B6C1CB]">
                        Explore our illustrative property collection and discover spaces
                        created for modern living.
                    </p>

                    <p className="mt-4 text-[10px] tracking-wide text-[#9BA7B3]">
                        All property names, prices and availability shown are demonstration data.
                    </p>
                </div>
            </section>

            <section className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
                <div className="mb-8 flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
                    <div>
                        <p className="text-[10px] tracking-[0.2em] text-[#C6A36B]">
                            PROPERTY COLLECTION
                        </p>

                        <h2 className="mt-2 font-display text-3xl">
                            Explore Properties
                        </h2>

                        <p className="mt-2 text-sm text-[#9BA7B3]">
                            {filtered.length} demonstration{" "}
                            {filtered.length === 1 ? "property" : "properties"} found
                        </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 xl:w-[560px]">
                        <label className="flex h-12 items-center gap-3 border border-[#344252] bg-[#14263D] px-4">
                            <Search size={17} className="shrink-0 text-[#C6A36B]" />

                            <input
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Search by name or location..."
                                className="w-full bg-transparent text-sm outline-none placeholder:text-[#718091]"
                            />
                        </label>

                        <label className="flex h-12 items-center gap-3 border border-[#344252] bg-[#14263D] px-4">
                            <SlidersHorizontal
                                size={16}
                                className="shrink-0 text-[#C6A36B]"
                            />

                            <select
                                value={sort}
                                onChange={(event) => setSort(event.target.value)}
                                className="w-full bg-transparent text-sm text-[#F7F4EE] outline-none"
                            >
                                <option value="featured" className="bg-[#14263D]">
                                    Featured
                                </option>
                                <option value="low" className="bg-[#14263D]">
                                    Price: Low to High
                                </option>
                                <option value="high" className="bg-[#14263D]">
                                    Price: High to Low
                                </option>
                            </select>
                        </label>
                    </div>
                </div>

                <div className="mb-8 flex flex-wrap gap-2">
                    {types.map((item) => (
                        <button
                            type="button"
                            key={item}
                            onClick={() => setType(item)}
                            className={`border px-4 py-2 text-xs transition ${type === item
                                    ? "border-[#C6A36B] bg-[#C6A36B] text-[#14263D]"
                                    : "border-[#344252] text-[#B6C1CB] hover:border-[#C6A36B] hover:text-[#C6A36B]"
                                }`}
                        >
                            {item}
                        </button>
                    ))}
                </div>

                {filtered.length > 0 ? (
                    <div className="grid gap-7 sm:grid-cols-2 xl:grid-cols-3">
                        {filtered.map((property) => (
                            <PropertyCard
                                key={property.slug}
                                property={property}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="border border-dashed border-[#344252] px-5 py-20 text-center">
                        <Search size={30} className="mx-auto text-[#C6A36B]" />

                        <h3 className="mt-4 font-display text-2xl">
                            No properties found
                        </h3>

                        <p className="mt-2 text-sm text-[#9BA7B3]">
                            Try another keyword or change your filters.
                        </p>

                        <button
                            type="button"
                            onClick={clearFilters}
                            className="mt-6 border border-[#C6A36B] px-5 py-3 text-xs text-[#C6A36B] transition hover:bg-[#C6A36B] hover:text-[#14263D]"
                        >
                            Clear Filters
                        </button>
                    </div>
                )}
            </section>

            <section className="border-t border-white/10 bg-[#14263D] px-5 py-16 text-center sm:px-8">
                <p className="text-[10px] tracking-[0.2em] text-[#C6A36B]">
                    HAVE A REQUIREMENT?
                </p>

                <h2 className="mx-auto mt-3 max-w-2xl font-display text-3xl sm:text-4xl">
                    Let&apos;s Find a Space That Feels Like Yours.
                </h2>

                <Link
                    href="/enquire"
                    className="mt-7 inline-flex items-center gap-3 bg-[#C6A36B] px-7 py-4 text-xs font-semibold text-[#14263D] transition hover:bg-[#D8B982]"
                >
                    Share Your Requirement
                    <ArrowUpRight size={16} />
                </Link>
            </section>
        </main>
    );
}
