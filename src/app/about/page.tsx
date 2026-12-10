
import Link from "next/link";
import {
    ArrowUpRight,
    Compass,
    DraftingCompass,
    Layers3,
    Eye,
    Target,
} from "lucide-react";
import SectionTitle from "@/components/section-title";

const principles = [
    {
        icon: Compass,
        title: "Purposeful Perspective",
        text: "Start with understanding the opportunity, its context and the people it may serve.",
    },
    {
        icon: DraftingCompass,
        title: "Thoughtful Planning",
        text: "Consider how design, function and planning work together to shape a place.",
    },
    {
        icon: Layers3,
        title: "Connected Thinking",
        text: "Bring together different considerations to develop a clearer overall direction.",
    },
];

export default function AboutPage() {
    return (
        <main>
            <section className="relative flex min-h-[420px] items-center overflow-hidden bg-[#14263D]">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85')] bg-cover bg-center opacity-25" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#101B29] via-[#101B29]/90 to-[#101B29]/50" />

                <div className="relative mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
                    <span className="text-[10px] font-bold tracking-[2.5px] text-Builders-gold">
                        ABOUT Builders
                    </span>

                    <h1 className="mt-6 font-display text-5xl font-medium leading-tight text-white sm:text-6xl lg:text-7xl">
                        A considered perspective
                        <br />
                        on <em className="text-Builders-gold">real estate.</em>
                    </h1>

                    <p className="mt-6 max-w-lg text-sm leading-8 text-white/70">
                        Exploring the possibilities of property, development
                        and the built environment.
                    </p>

                    <div className="mt-8 text-[11px] text-white/60">
                        <Link href="/" className="text-Builders-gold">Home</Link>
                        <span className="mx-3">/</span>
                        About Us
                    </div>
                </div>
            </section>

            <section className="bg-[#101B29] py-20 sm:py-28">
                <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-24 lg:px-12">
                    <div>
                        <span className="text-[10px] font-bold tracking-[2.5px] text-Builders-gold">
                            WHO WE ARE
                        </span>

                        <h2 className="mt-5 font-display text-4xl font-medium leading-tight text-white sm:text-5xl">
                            Beyond buildings.
                            <br />
                            Towards <em className="text-Builders-gold">possibility.</em>
                        </h2>
                    </div>

                    <div className="space-y-5 text-sm leading-8 text-[#AAB4BF]">
                        <p>
                            Builders Consulting Group is presented here as a real estate
                            development and property consultancy brand focused on
                            thoughtful spaces and opportunities.
                        </p>
                        <p>
                            This demonstration website brings together an editorial
                            approach to development concepts, property exploration
                            and client enquiries.
                        </p>
                        <p>
                            Company history, registration, completed projects,
                            credentials and operational claims must be confirmed
                            by the company before publication.
                        </p>
                    </div>
                </div>
            </section>

            <section className="bg-[#14263D] py-8 sm:py-12">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
                    <div className="relative h-[280px] overflow-hidden sm:h-[470px]">
                        <img
                            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1900&q=85"
                            alt="Contemporary architectural residence"
                            className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        <span className="absolute bottom-5 left-5 text-[10px] tracking-widest text-white">
                            DESIGN · SPACE · PERSPECTIVE
                        </span>
                    </div>
                    <p className="mt-3 text-[10px] text-[#82909E]">
                        Illustrative architectural imagery.
                    </p>
                </div>
            </section>

            <section className="bg-[#101B29] py-20 sm:py-28">
                <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 md:grid-cols-2 lg:px-12">
                    <article className="border border-white/10 bg-[#172536] p-8 sm:p-11">
                        <Eye size={30} className="mb-8 text-Builders-gold" />
                        <span className="text-[10px] font-bold tracking-[2px] text-Builders-gold">
                            OUR VISION
                        </span>
                        <h2 className="mt-4 font-display text-3xl text-white">
                            See the bigger picture.
                        </h2>
                        <p className="mt-4 text-sm leading-8 text-[#AAB4BF]">
                            To present a thoughtful perspective on the opportunities
                            and possibilities within real estate and the built environment.
                        </p>
                    </article>

                    <article className="border border-white/10 bg-[#172536] p-8 sm:p-11">
                        <Target size={30} className="mb-8 text-Builders-gold" />
                        <span className="text-[10px] font-bold tracking-[2px] text-Builders-gold">
                            OUR MISSION
                        </span>
                        <h2 className="mt-4 font-display text-3xl text-white">
                            Bring ideas into focus.
                        </h2>
                        <p className="mt-4 text-sm leading-8 text-[#AAB4BF]">
                            To create a clear platform for exploring development
                            concepts, property opportunities and meaningful client
                            conversations.
                        </p>
                    </article>
                </div>
            </section>

            <section className="bg-[#14263D] py-20 sm:py-28">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
                    <SectionTitle
                        eyebrow="OUR PRINCIPLES"
                        title="The thinking behind the approach."
                        description="A set of guiding ideas for how this brand presents property and development opportunities."
                    />

                    <div className="mt-12 grid gap-5 md:grid-cols-3">
                        {principles.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <article
                                    key={item.title}
                                    className="border border-white/10 bg-[#172536] p-7 transition hover:border-Builders-gold/50"
                                >
                                    <span className="text-xs text-Builders-gold">
                                        0{index + 1}
                                    </span>
                                    <Icon size={27} className="mt-7 text-Builders-gold" />
                                    <h3 className="mt-6 font-display text-2xl text-white">
                                        {item.title}
                                    </h3>
                                    <p className="mt-4 text-xs leading-7 text-[#AAB4BF]">
                                        {item.text}
                                    </p>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="bg-Builders-green py-20">
                <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center lg:px-12">
                    <div>
                        <span className="text-[10px] font-bold tracking-[2px] text-[#E2C58F]">
                            LET'S CONNECT
                        </span>
                        <h2 className="mt-4 font-display text-4xl text-white sm:text-5xl">
                            Start with a conversation.
                        </h2>
                        <p className="mt-4 text-sm text-white/70">
                            Have a property or development opportunity to discuss?
                        </p>
                    </div>

                    <Link
                        href="/contact"
                        className="inline-flex w-fit items-center gap-3 bg-Builders-gold px-6 py-4 text-xs font-bold text-Builders-navy hover:bg-[#D8B77F]"
                    >
                        Contact Builders <ArrowUpRight size={17} />
                    </Link>
                </div>
            </section>
        </main>
    );
}
