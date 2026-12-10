
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { useTheme } from "@/components/theme-provider";

const animatedWords = [
    "possibilities.",
    "potential.",
    "progress.",
    "new beginnings.",
];

const videoUrl = "/videos/hero.mp4";

export default function Hero() {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    const [wordIndex, setWordIndex] = useState(0);
    const [text, setText] = useState("");
    const [deleting, setDeleting] = useState(false);
    const [videoFailed, setVideoFailed] = useState(false);

    useEffect(() => {
        const word = animatedWords[wordIndex];
        let timeout: ReturnType<typeof setTimeout>;

        if (!deleting && text.length < word.length) {
            timeout = setTimeout(() => {
                setText(word.slice(0, text.length + 1));
            }, 85);
        } else if (!deleting && text.length === word.length) {
            timeout = setTimeout(() => setDeleting(true), 1800);
        } else if (deleting && text.length > 0) {
            timeout = setTimeout(() => {
                setText(word.slice(0, text.length - 1));
            }, 40);
        } else {
            setDeleting(false);
            setWordIndex((previous) => (previous + 1) % animatedWords.length);
        }

        return () => clearTimeout(timeout);
    }, [text, deleting, wordIndex]);

    const headingColor = isDark ? "text-white" : "text-[#252C34]";
    const descriptionColor = isDark ? "text-white/80" : "text-white/95";
    const secondaryTextColor = isDark ? "text-white" : "text-[#252C34]";
    const secondaryBorderColor = isDark
        ? "border-white/50"
        : "border-white/80";
    const bottomTextColor = isDark ? "text-white/75" : "text-white/90";
    const bottomBorderColor = isDark
        ? "border-white/25"
        : "border-white/40";

    return (
        <section className="relative flex min-h-[720px] items-center overflow-hidden bg-[#14263D] lg:min-h-[850px]">

            {/* Background fallback image */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=90')",
                }}
            />

            {/* Background video */}
            {!videoFailed && (
                <video
                    className="absolute inset-0 h-full w-full object-cover object-center"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    poster="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=90"
                    onError={() => setVideoFailed(true)}
                >
                    <source src={videoUrl} type="video/mp4" />
                </video>
            )}

            {/* Theme-aware cinematic overlays */}
            <div
                className={`absolute inset-0 ${isDark ? "bg-[#0C1928]/30" : "bg-[#14263D]/15"
                    }`}
            />

            <div
                className={`absolute inset-0 ${isDark
                        ? "bg-gradient-to-r from-[#0C1928]/85 via-[#0C1928]/45 to-transparent"
                        : "bg-gradient-to-r from-[#0C1928]/75 via-[#0C1928]/35 to-transparent"
                    }`}
            />

            <div
                className={`absolute inset-0 ${isDark
                        ? "bg-gradient-to-t from-[#101B29]/65 via-transparent to-transparent"
                        : "bg-gradient-to-t from-[#101B29]/45 via-transparent to-transparent"
                    }`}
            />

            {/* Subtle animated golden light */}
            <motion.div
                className="pointer-events-none absolute -right-32 top-20 h-[350px] w-[350px] rounded-full bg-[#C6A36B]/[0.06] blur-[60px]"
                animate={{
                    x: [0, -30, 0],
                    y: [0, 25, 0],
                }}
                transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />

            {/* Main content */}
            <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-32 pt-32 sm:px-8 lg:px-12">

                {/* Intro label */}
                <motion.div
                    initial={{ opacity: 0, x: -35 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="max-w-4xl"
                >
                    <span className="inline-flex items-center gap-3 text-[10px] font-bold tracking-[2.5px] text-[#D8B77F] sm:text-xs">
                        <motion.span
                            initial={{ width: 0 }}
                            animate={{ width: 32 }}
                            transition={{ duration: 1.2, delay: 0.6 }}
                            className="h-px bg-[#D8B77F]"
                        />
                        REAL ESTATE · DEVELOPMENT · CONSULTANCY
                    </span>

                    {/* Animated heading */}
                    <motion.h1
                        initial={{ opacity: 0, y: 45 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.1, delay: 0.35 }}
                        className={`mt-8 font-display text-5xl font-medium leading-[1.12] tracking-tight sm:text-6xl lg:text-8xl ${headingColor}`}
                    >
                        Creating spaces.
                        <br />
                        Shaping{" "}
                        <span className="inline-block min-w-[270px] text-[#D8B77F] sm:min-w-[390px]">
                            {text}
                            <motion.span
                                animate={{ opacity: [1, 0, 1] }}
                                transition={{
                                    duration: 0.8,
                                    repeat: Infinity,
                                }}
                                className="ml-1 inline-block h-[0.82em] w-[2px] translate-y-1 bg-[#D8B77F]"
                            />
                        </span>
                    </motion.h1>

                    {/* Animated underline */}
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: [0, 110, 85, 110] }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="mt-8 h-[2px] bg-[#C6A36B]"
                    />

                    {/* Description animation */}
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{
                            opacity: [0, 1, 1],
                            y: [30, 0, 0],
                        }}
                        transition={{
                            duration: 1.2,
                            delay: 0.65,
                        }}
                        className={`mt-8 max-w-xl text-sm leading-8 sm:text-base ${descriptionColor}`}
                    >
                        Thoughtful real estate development and property
                        perspectives, shaped around the way people live,
                        work and invest.
                    </motion.p>

                    {/* Animated CTA buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 35 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.9 }}
                        className="mt-11 flex flex-wrap items-center gap-5 sm:gap-7"
                    >
                        {/* Primary CTA */}
                        <motion.div
                            whileHover={{
                                y: -6,
                                scale: 1.035,
                            }}
                            whileTap={{ scale: 0.96 }}
                            transition={{
                                type: "spring",
                                stiffness: 300,
                                damping: 18,
                            }}
                        >
                            <Link
                                href="/developments"
                                className="group relative inline-flex min-h-14 items-center gap-4 overflow-hidden bg-[#C6A36B] px-7 py-4 text-xs font-bold tracking-wide text-[#14263D] shadow-[0_8px_30px_rgba(198,163,107,0.2)] transition-shadow duration-500 hover:shadow-[0_12px_45px_rgba(198,163,107,0.5)]"
                            >
                                <span className="relative z-10">
                                    EXPLORE DEVELOPMENTS
                                </span>

                                <motion.span
                                    className="relative z-10"
                                    animate={{ x: [0, 4, 0], y: [0, -2, 0] }}
                                    transition={{
                                        duration: 1.8,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                    }}
                                >
                                    <ArrowUpRight size={18} />
                                </motion.span>

                                <motion.span
                                    className="absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-white/30 blur-sm"
                                    animate={{ x: ["-150%", "450%"] }}
                                    transition={{
                                        duration: 2.8,
                                        repeat: Infinity,
                                        repeatDelay: 1.2,
                                        ease: "easeInOut",
                                    }}
                                />
                            </Link>
                        </motion.div>

                        {/* Secondary CTA */}
                        <motion.div
                            whileHover={{ y: -4 }}
                            whileTap={{ scale: 0.96 }}
                        >
                            <Link
                                href="/about"
                                className={`group inline-flex items-center gap-3 border-b pb-3 text-xs font-bold tracking-wide transition-all duration-500 hover:border-[#D8B77F] hover:text-[#D8B77F] ${secondaryTextColor} ${secondaryBorderColor}`}
                            >
                                DISCOVER Builders

                                <motion.span
                                    animate={{ x: [0, 3, 0], y: [0, -3, 0] }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                    }}
                                >
                                    <ArrowUpRight size={16} />
                                </motion.span>
                            </Link>
                        </motion.div>
                    </motion.div>
                </motion.div>

                {/* Bottom information bar */}
                <div
                    className={`absolute bottom-8 left-5 right-5 flex items-center justify-between border-t pt-5 text-[9px] tracking-[1.5px] sm:left-8 sm:right-8 lg:left-12 lg:right-12 ${bottomTextColor} ${bottomBorderColor}`}
                >
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.2 }}
                    >
                        NAIROBI, KENYA
                    </motion.span>

                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.5 }}
                        className="hidden sm:block"
                    >
                        DESIGN · DEVELOPMENT · PERSPECTIVE
                    </motion.span>

                    <motion.a
                        href="#introduction"
                        whileHover={{ scale: 1.08 }}
                        className="group flex items-center gap-2 transition-colors duration-300 hover:text-[#D8B77F]"
                    >
                        SCROLL TO EXPLORE

                        <motion.span
                            animate={{ y: [0, 7, 0] }}
                            transition={{
                                duration: 1.2,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        >
                            <ArrowDown size={15} />
                        </motion.span>
                    </motion.a>
                </div>
            </div>
        </section>
    );
}
