
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

const phrases = ["possibility.", "potential.", "progress.", "a better future."];

export default function IntroductionSection() {
    const [phraseIndex, setPhraseIndex] = useState(0);
    const [characterIndex, setCharacterIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    const currentPhrase = phrases[phraseIndex];

    useEffect(() => {
        let timeout: ReturnType<typeof setTimeout>;

        if (!isDeleting && characterIndex < currentPhrase.length) {
            timeout = setTimeout(() => {
                setCharacterIndex((previous) => previous + 1);
            }, 85);
        } else if (!isDeleting && characterIndex === currentPhrase.length) {
            timeout = setTimeout(() => setIsDeleting(true), 1600);
        } else if (isDeleting && characterIndex > 0) {
            timeout = setTimeout(() => {
                setCharacterIndex((previous) => previous - 1);
            }, 38);
        } else {
            setIsDeleting(false);
            setPhraseIndex((previous) => (previous + 1) % phrases.length);
        }

        return () => clearTimeout(timeout);
    }, [characterIndex, isDeleting, currentPhrase]);

    return (
        <section
            id="introduction"
            className="relative isolate flex min-h-[650px] w-full items-center overflow-hidden bg-[#14263D] py-24 sm:min-h-[720px] sm:py-28"
        >
            {/* Full-width background video */}
            <video
                className="absolute inset-0 -z-20 h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg"
            >
                <source
                    src="https://videos.pexels.com/video-files/36869063/36869063-hd_1920_1080_30fps.mp4"
                    type="video/mp4"
                />
            </video>

            {/* Dark cinematic overlays */}
            <div className="absolute inset-0 -z-10 bg-[#101D2B]/75" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101D2B]/90 via-[#14263D]/65 to-[#14263D]/35" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#101D2B]/65 via-transparent to-[#101D2B]/25" />

            <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.2fr_.8fr] lg:items-end lg:gap-20 lg:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                >
                    <span className="inline-flex items-center gap-3 text-[10px] font-bold tracking-[3px] text-[#C6A36B] sm:text-xs">
                        <span className="h-px w-8 bg-[#C6A36B]" />
                        A DIFFERENT PERSPECTIVE
                    </span>

                    <h2 className="mt-7 font-display text-4xl font-medium leading-[1.2] text-white sm:text-5xl lg:text-6xl xl:text-7xl">
                        Real estate is
                        <br />
                        more than property.
                        <br />
                        It is about{" "}
                        <span className="inline-block min-w-[230px] text-[#D7B77F] sm:min-w-[340px]">
                            {currentPhrase.slice(0, characterIndex)}
                            <span className="ml-1 inline-block h-[0.85em] w-[2px] translate-y-1 animate-pulse bg-[#D7B77F]" />
                        </span>
                    </h2>

                    <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: 100 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.1, delay: 0.4 }}
                        className="mt-8 h-[2px] bg-[#C6A36B]"
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.9, delay: 0.2 }}
                >
                    <p className="max-w-lg text-sm leading-8 text-white/80 sm:text-base sm:leading-9">
                        Builders Consulting Group presents a considered approach
                        to real estate development and property opportunities.
                        We bring together thoughtful perspectives on spaces,
                        planning and the built environment.
                    </p>

                    <Link
                        href="/about"
                        className="group relative mt-9 inline-flex items-center gap-4 overflow-hidden border border-[#C6A36B]/70 bg-[#C6A36B]/10 px-7 py-4 text-xs font-bold tracking-[1.5px] text-white transition-all duration-500 hover:border-[#C6A36B] hover:bg-[#C6A36B] hover:text-[#14263D] hover:shadow-[0_0_35px_rgba(198,163,107,0.25)]"
                    >
                        <span className="relative z-10">DISCOVER OUR APPROACH</span>

                        <ArrowUpRight
                            size={18}
                            className="relative z-10 transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-1"
                        />

                        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                    </Link>
                </motion.div>
            </div>

            {/* Bottom decorative line */}
            <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#C6A36B]/70 to-transparent" />
        </section>
    );
}
