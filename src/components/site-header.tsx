
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Menu,
    X,
    Sun,
    Moon,
    ArrowUpRight,
    LockKeyhole,
} from "lucide-react";
import { Suspense } from "react";
import { useTheme } from "./theme-provider";
import LoginModal from "./login-modal";

const links = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Developments", href: "/developments" },
    { label: "Properties", href: "/properties" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
    const pathname = usePathname();
    const { theme, toggle } = useTheme();

    const isDark = theme === "dark";

    const [mobileOpen, setMobileOpen] = useState(false);
    const [loginOpen, setLoginOpen] = useState(false);

    const headerBg = isDark
        ? "bg-[#101B29]/95"
        : "bg-[#F7F4EE]/95";

    const primaryText = isDark
        ? "text-[#F7F4EE]"
        : "text-[#252C34]";

    const secondaryText = isDark
        ? "text-[#C2CBD3]"
        : "text-[#4E5965]";

    const borderColor = isDark
        ? "border-white/15"
        : "border-[#D8D2C8]";

    return (
        <>
            <header
                className={`sticky top-0 z-50 border-b ${borderColor} ${headerBg} backdrop-blur-xl transition-colors duration-300`}
            >
                <div className="mx-auto flex h-[78px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">

                    {/* Logo */}
                    <Link href="/" className="flex shrink-0 items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center border border-[#C6A36B] font-display text-2xl text-[#C6A36B]">
                            A
                        </span>

                        <span>
                            <span className={`block font-display text-lg tracking-[0.18em] ${primaryText}`}>
                                Builders
                            </span>

                            <span className="block text-[9px] tracking-[0.2em] text-[#C6A36B]">
                                CONSULTING GROUP
                            </span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden items-center gap-6 xl:flex">
                        {links.map((link) => {
                            const active =
                                link.href === "/"
                                    ? pathname === "/"
                                    : pathname.startsWith(link.href);

                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`text-xs transition-colors duration-300 ${active
                                            ? "text-[#C6A36B]"
                                            : `${secondaryText} hover:text-[#C6A36B]`
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Desktop Actions */}
                    <div className="hidden items-center gap-3 xl:flex">

                        {/* <button
                            type="button"
                            onClick={toggle}
                            aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
                            title={`Switch to ${isDark ? "light" : "dark"} theme`}
                            className={`flex h-10 w-10 items-center justify-center border ${borderColor} text-[#C6A36B] transition-all duration-300 hover:border-[#C6A36B] hover:bg-[#C6A36B]/10`}
                        >
                            {isDark ? <Sun size={17} /> : <Moon size={17} />}
                        </button> */}

                        {/* <button
                            type="button"
                            onClick={() => setLoginOpen(true)}
                            className={`flex h-10 items-center gap-2 border ${borderColor} px-4 text-xs ${primaryText} transition hover:border-[#C6A36B] hover:text-[#C6A36B]`}
                        >
                            <LockKeyhole size={14} />
                            Login
                        </button> */}

                        <Link
                            href="/enquire"
                            className="flex h-10 items-center gap-2 bg-[#C6A36B] px-5 text-xs font-semibold text-[#14263D] transition hover:bg-[#D8B982]"
                        >
                            Enquire Now
                            <ArrowUpRight size={15} />
                        </Link>
                    </div>

                    {/* Mobile Actions */}
                    <div className="flex items-center gap-2 xl:hidden">

                        {/* <button
                            type="button"
                            onClick={toggle}
                            aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
                            className={`flex h-10 w-10 items-center justify-center border ${borderColor} text-[#C6A36B] transition-all duration-300 hover:bg-[#C6A36B]/10`}
                        >
                            {isDark ? <Sun size={17} /> : <Moon size={17} />}
                        </button> */}

                        <button
                            type="button"
                            onClick={() => setMobileOpen((value) => !value)}
                            aria-label="Toggle navigation"
                            aria-expanded={mobileOpen}
                            className={`flex h-10 w-10 items-center justify-center border ${borderColor} ${primaryText}`}
                        >
                            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {mobileOpen && (
                    <div
                        className={`border-t ${borderColor} ${isDark ? "bg-[#14263D]" : "bg-white"} px-5 py-5 xl:hidden`}
                    >
                        <nav className="space-y-1">
                            {links.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMobileOpen(false)}
                                    className={`block px-3 py-3 text-sm transition ${pathname === link.href
                                            ? "bg-[#C6A36B]/10 text-[#C6A36B]"
                                            : `${secondaryText} hover:bg-[#C6A36B]/10`
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>

                        <div className="mt-4 grid grid-cols-2 gap-3">
                            {/* <button
                                type="button"
                                onClick={() => {
                                    setLoginOpen(true);
                                    setMobileOpen(false);
                                }}
                                className={`flex h-12 items-center justify-center gap-2 border ${borderColor} ${primaryText}`}
                            >
                                <LockKeyhole size={14} />
                                Login
                            </button> */}

                            <Link
                                href="/enquire"
                                onClick={() => setMobileOpen(false)}
                                className="flex h-12 items-center justify-center gap-2 bg-[#C6A36B] text-sm font-semibold text-[#14263D]"
                            >
                                Enquire Now
                                <ArrowUpRight size={15} />
                            </Link>
                        </div>
                    </div>
                )}
            </header>

            {/* <LoginModal
                isOpen={loginOpen}
                onClose={() => setLoginOpen(false)}
            /> */}
        </>
    );
}
