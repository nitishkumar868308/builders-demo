
import Link from "next/link";
import {
    ArrowUpRight,
    Building2,
    MapPin,
    MoveUpRight,
} from "lucide-react";

const footerLinks = [
    { label: "About Us", href: "/about" },
    { label: "Developments", href: "/developments" },
    { label: "Properties", href: "/properties" },
    { label: "Services", href: "/services" },
    { label: "FAQs", href: "/faqs" },
    { label: "Contact", href: "/contact" },
];

export default function SiteFooter() {
    return (
        <footer className="border-t border-white/10 bg-[#0B1521] text-white">
            <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-4 lg:px-12">
                <div className="lg:col-span-2">
                    <Link href="/" className="inline-flex items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center border border-Builders-gold/60 text-Builders-gold">
                            <Building2 size={22} />
                        </span>
                        <span>
                            <span className="block font-display text-xl font-semibold tracking-wide">
                                Builders
                            </span>
                            <span className="block text-[8px] tracking-[2px] text-[#AAB4BF]">
                                CONSULTING GROUP
                            </span>
                        </span>
                    </Link>

                    <p className="mt-6 max-w-md text-sm leading-8 text-[#AAB4BF]">
                        A considered perspective on real estate development,
                        property opportunities and the built environment.
                    </p>

                    <div className="mt-6 flex items-center gap-2 text-xs text-[#AAB4BF]">
                        <MapPin size={15} className="text-Builders-gold" />
                        Nairobi, Kenya
                    </div>
                </div>

                <div>
                    <h3 className="mb-6 text-xs font-bold tracking-[1.5px] text-Builders-gold">
                        EXPLORE
                    </h3>
                    <div className="flex flex-col gap-4">
                        {footerLinks.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="w-fit text-xs text-[#AAB4BF] transition hover:text-Builders-gold"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="mb-6 text-xs font-bold tracking-[1.5px] text-Builders-gold">
                        START A CONVERSATION
                    </h3>
                    <p className="text-xs leading-7 text-[#AAB4BF]">
                        Have a property opportunity or development enquiry?
                        Connect with us through the enquiry page.
                    </p>

                    <Link
                        href="/enquire"
                        className="mt-6 inline-flex items-center gap-2 border-b border-Builders-gold pb-2 text-xs font-semibold text-white transition hover:text-Builders-gold"
                    >
                        Send an Enquiry <MoveUpRight size={15} />
                    </Link>
                </div>
            </div>

            <div className="border-t border-white/10">
                <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-5 py-6 text-[10px] text-[#82909E] sm:px-8 md:flex-row lg:px-12">
                    <p>© 2026 Builders Consulting Group.</p>
                    <p>Demonstration website · Content subject to verification</p>
                </div>
            </div>
        </footer>
    );
}
