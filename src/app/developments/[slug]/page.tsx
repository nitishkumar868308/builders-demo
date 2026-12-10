
import Link from "next/link";
import { notFound } from "next/navigation";
import {
    ArrowLeft,
    ArrowUpRight,
    MapPin,
    CheckCircle2,
} from "lucide-react";
import { projects } from "@/lib/demo-data";

export function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug,
    }));
}

export default async function DevelopmentDetailPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const project = projects.find((item) => item.slug === slug);

    if (!project) notFound();

    return (
        <main>
            <section className="relative flex min-h-[560px] items-end overflow-hidden bg-[#14263D]">
                <img
                    src={project.image}
                    alt={project.name}
                    className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101B29] via-[#101B29]/55 to-transparent" />

                <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-28 sm:px-8 lg:px-12">
                    <Link
                        href="/developments"
                        className="mb-12 inline-flex items-center gap-2 text-xs text-white/80 hover:text-Builders-gold"
                    >
                        <ArrowLeft size={15} /> All Developments
                    </Link>

                    <span className="block text-[10px] font-bold tracking-[2px] text-Builders-gold">
                        {project.category}
                    </span>

                    <h1 className="mt-4 font-display text-5xl text-white sm:text-6xl lg:text-7xl">
                        {project.name}
                    </h1>

                    <p className="mt-5 flex items-center gap-2 text-sm text-white/75">
                        <MapPin size={16} /> {project.location}
                    </p>

                    <span className="mt-5 inline-block border border-white/30 px-3 py-2 text-[10px] text-white">
                        {project.status}
                    </span>
                </div>
            </section>

            <section className="bg-[#101B29] py-20 sm:py-28">
                <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_330px] lg:gap-20 lg:px-12">
                    <div>
                        <span className="text-[10px] font-bold tracking-[2px] text-Builders-gold">
                            ABOUT THE DEVELOPMENT
                        </span>

                        <h2 className="mt-5 font-display text-4xl leading-tight text-white sm:text-5xl">
                            A concept shaped around
                            <br />
                            <em className="text-Builders-gold">the experience of space.</em>
                        </h2>

                        <p className="mt-7 text-sm leading-8 text-[#AAB4BF]">
                            {project.description}
                        </p>

                        <p className="mt-5 text-sm leading-8 text-[#AAB4BF]">
                            This page is a design demonstration. Project information,
                            development status, specifications and availability must
                            be verified before being presented as actual commercial information.
                        </p>

                        <div className="my-9 grid gap-4 sm:grid-cols-2">
                            {project.features.map((feature) => (
                                <div
                                    key={feature}
                                    className="flex items-center gap-3 text-xs text-[#D9E0E7]"
                                >
                                    <CheckCircle2 size={17} className="shrink-0 text-Builders-gold" />
                                    {feature}
                                </div>
                            ))}
                        </div>

                        <Link
                            href={`/enquire?subject=${encodeURIComponent(project.name)}&kind=Project%20Enquiry`}
                            className="inline-flex items-center gap-3 bg-Builders-gold px-6 py-4 text-xs font-bold text-Builders-navy hover:bg-[#D8B77F]"
                        >
                            Enquire About This Project <ArrowUpRight size={17} />
                        </Link>
                    </div>

                    <aside className="h-fit border border-white/10 bg-[#172536] p-7">
                        <span className="text-[10px] font-bold tracking-[2px] text-Builders-gold">
                            PROJECT OVERVIEW
                        </span>

                        {[
                            ["Development", project.name],
                            ["Category", project.category],
                            ["Location", project.location],
                            ["Demo Status", project.status],
                        ].map(([label, value]) => (
                            <div
                                key={label}
                                className="border-b border-white/10 py-5"
                            >
                                <span className="block text-[10px] text-[#82909E]">
                                    {label}
                                </span>
                                <strong className="mt-2 block text-sm font-medium text-white">
                                    {value}
                                </strong>
                            </div>
                        ))}

                        <Link
                            href={`/enquire?subject=${encodeURIComponent(project.name)}&kind=Site%20Visit%20Request`}
                            className="mt-6 flex items-center justify-between gap-3 text-xs font-bold text-Builders-gold hover:text-white"
                        >
                            Request a Site Visit <ArrowUpRight size={17} />
                        </Link>
                    </aside>
                </div>
            </section>

            <section className="bg-[#14263D] py-20 sm:py-28">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
                    <span className="text-[10px] font-bold tracking-[2px] text-Builders-gold">
                        DESIGN INSPIRATION
                    </span>
                    <h2 className="mt-4 font-display text-4xl text-white sm:text-5xl">
                        A closer look at the <em className="text-Builders-gold">spaces.</em>
                    </h2>

                    <div className="mt-10 grid gap-5 md:grid-cols-2">
                        {project.gallery.map((image, index) => (
                            <img
                                key={image}
                                src={image}
                                alt={`${project.name} visual reference ${index + 1}`}
                                className="h-[260px] w-full object-cover sm:h-[350px]"
                            />
                        ))}
                    </div>

                    <p className="mt-5 text-[10px] text-[#82909E]">
                        Visual references are illustrative imagery and are not confirmed photographs of this project.
                    </p>
                </div>
            </section>
        </main>
    );
}
