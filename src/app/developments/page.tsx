
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, ArrowUpRight } from "lucide-react";
import ProjectCard from "@/components/project-card";
import { projects } from "@/lib/demo-data";

export default function DevelopmentsPage() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [location, setLocation] = useState("All");

    const categories = [
        "All",
        ...Array.from(new Set(projects.map((item) => item.category))),
    ];

    const locations = [
        "All",
        ...Array.from(new Set(projects.map((item) => item.location))),
    ];

    const filteredProjects = useMemo(() => {
        return projects.filter((project) => {
            const matchesSearch =
                `${project.name} ${project.location} ${project.description}`
                    .toLowerCase()
                    .includes(search.toLowerCase());

            const matchesCategory =
                category === "All" || project.category === category;

            const matchesLocation =
                location === "All" || project.location === location;

            return matchesSearch && matchesCategory && matchesLocation;
        });
    }, [search, category, location]);

    return (
        <main>
            <section className="relative flex min-h-[420px] items-center overflow-hidden bg-[#14263D]">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85')] bg-cover bg-center opacity-25" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#101B29] via-[#101B29]/90 to-[#101B29]/50" />

                <div className="relative mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
                    <span className="text-[10px] font-bold tracking-[2.5px] text-Builders-gold">
                        OUR PORTFOLIO
                    </span>
                    <h1 className="mt-6 font-display text-5xl font-medium text-white sm:text-6xl lg:text-7xl">
                        Developments with
                        <br />
                        <em className="text-Builders-gold">possibility.</em>
                    </h1>
                    <p className="mt-6 max-w-lg text-sm leading-8 text-white/70">
                        Explore illustrative development concepts and architectural perspectives.
                    </p>
                    <div className="mt-8 text-[11px] text-white/60">
                        <Link href="/" className="text-Builders-gold">Home</Link>
                        <span className="mx-3">/</span>
                        Developments
                    </div>
                </div>
            </section>

            <section className="bg-[#101B29] py-20 sm:py-28">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
                    <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
                        <div>
                            <span className="text-[10px] font-bold tracking-[2.5px] text-Builders-gold">
                                DEVELOPMENT COLLECTION
                            </span>
                            <h2 className="mt-4 font-display text-4xl text-white sm:text-5xl">
                                Explore the <em className="text-Builders-gold">collection.</em>
                            </h2>
                        </div>
                        <p className="max-w-md text-xs leading-7 text-[#AAB4BF]">
                            Browse concepts by development type or location.
                            All displayed projects are illustrative demo content.
                        </p>
                    </div>

                    <div className="grid gap-3 border border-white/10 bg-[#172536] p-4 md:grid-cols-[1fr_220px_220px]">
                        <label className="flex min-h-12 items-center gap-3 border border-white/10 bg-[#101B29] px-4 text-[#AAB4BF]">
                            <Search size={17} />
                            <input
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Search developments..."
                                className="w-full bg-transparent text-xs text-white outline-none placeholder:text-[#82909E]"
                            />
                        </label>

                        <label className="flex min-h-12 items-center gap-3 border border-white/10 bg-[#101B29] px-4 text-[#AAB4BF]">
                            <SlidersHorizontal size={15} />
                            <select
                                value={category}
                                onChange={(event) => setCategory(event.target.value)}
                                className="w-full bg-transparent text-xs text-white outline-none"
                            >
                                {categories.map((item) => (
                                    <option key={item} value={item} className="bg-[#172536]">
                                        {item}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label className="flex min-h-12 items-center border border-white/10 bg-[#101B29] px-4">
                            <select
                                value={location}
                                onChange={(event) => setLocation(event.target.value)}
                                className="w-full bg-transparent text-xs text-white outline-none"
                            >
                                {locations.map((item) => (
                                    <option key={item} value={item} className="bg-[#172536]">
                                        {item}
                                    </option>
                                ))}
                            </select>
                        </label>
                    </div>

                    <p className="my-7 text-[11px] text-[#82909E]">
                        Showing {filteredProjects.length} development concepts
                    </p>

                    {filteredProjects.length > 0 ? (
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {filteredProjects.map((project) => (
                                <ProjectCard key={project.slug} project={project} />
                            ))}
                        </div>
                    ) : (
                        <div className="border border-dashed border-white/20 px-5 py-20 text-center">
                            <h3 className="font-display text-2xl text-white">
                                No matching developments
                            </h3>
                            <p className="mt-3 text-xs text-[#AAB4BF]">
                                Try changing your search or filters.
                            </p>
                            <button
                                type="button"
                                onClick={() => {
                                    setSearch("");
                                    setCategory("All");
                                    setLocation("All");
                                }}
                                className="mt-6 border border-Builders-gold px-5 py-3 text-xs font-bold text-Builders-gold hover:bg-Builders-gold hover:text-Builders-navy"
                            >
                                Clear Filters
                            </button>
                        </div>
                    )}

                    <p className="mt-6 text-[10px] leading-6 text-[#82909E]">
                        Projects and project statuses shown are sample demonstration content,
                        not verified live developments.
                    </p>
                </div>
            </section>

            <section className="bg-Builders-green py-20">
                <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center lg:px-12">
                    <div>
                        <span className="text-[10px] font-bold tracking-[2px] text-[#E2C58F]">
                            HAVE A PROJECT IN MIND?
                        </span>
                        <h2 className="mt-4 font-display text-4xl text-white sm:text-5xl">
                            Let's discuss the opportunity.
                        </h2>
                        <p className="mt-4 text-sm text-white/70">
                            Share your development enquiry with us.
                        </p>
                    </div>
                    <Link
                        href="/enquire"
                        className="inline-flex w-fit items-center gap-3 bg-Builders-gold px-6 py-4 text-xs font-bold text-Builders-navy hover:bg-[#D8B77F]"
                    >
                        Make an Enquiry <ArrowUpRight size={17} />
                    </Link>
                </div>
            </section>
        </main>
    );
}
