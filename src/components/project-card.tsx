
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { Project } from "@/lib/demo-data";

export default function ProjectCard({ project }: { project: Project }) {
    return (
        <article className="group overflow-hidden border border-white/10 bg-[#172536] transition duration-300 hover:-translate-y-1 hover:border-Builders-gold/50">
            <Link
                href={`/developments/${project.slug}`}
                className="relative block h-64 overflow-hidden sm:h-72"
            >
                <img
                    src={project.image}
                    alt={project.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <span className="absolute left-4 top-4 bg-[#14263D]/90 px-3 py-2 text-[9px] font-semibold tracking-wider text-white">
                    {project.category}
                </span>

                <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-Builders-gold text-Builders-navy transition group-hover:rotate-45">
                    <ArrowUpRight size={18} />
                </span>
            </Link>

            <div className="p-6">
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-Builders-gold">
                    <MapPin size={13} />
                    {project.location}
                </div>

                <h3 className="mt-3 font-display text-2xl font-medium text-white">
                    <Link href={`/developments/${project.slug}`}>
                        {project.name}
                    </Link>
                </h3>

                <p className="mt-3 min-h-16 text-xs leading-7 text-[#AAB4BF]">
                    {project.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="text-[10px] text-[#AAB4BF]">
                        {project.status}
                    </span>

                    <Link
                        href={`/developments/${project.slug}`}
                        className="flex items-center gap-2 text-[10px] font-bold text-Builders-gold transition hover:gap-3"
                    >
                        VIEW PROJECT <ArrowUpRight size={14} />
                    </Link>
                </div>
            </div>
        </article>
    );
}
