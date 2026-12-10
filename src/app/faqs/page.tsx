
"use client";

import { useMemo, useState } from "react";
import { ChevronDown, Search, MessageCircle } from "lucide-react";
import Link from "next/link";

const faqItems = [
    {
        category: "Properties",
        question: "How can I enquire about a property?",
        answer: "Open the property detail page and select Enquire About This Property. You can also use the general enquiry form to share your requirements.",
    },
    {
        category: "Properties",
        question: "Are the property prices on this website final?",
        answer: "No. The prices displayed in this website demonstration are illustrative only. Actual prices, availability and terms must be confirmed before making a decision.",
    },
    {
        category: "Properties",
        question: "Can I request a property viewing?",
        answer: "Yes. Use the Request a Site Visit option on a property detail page or submit a site visit request through the enquiry page.",
    },
    {
        category: "Enquiries",
        question: "How do I submit my property requirements?",
        answer: "Visit the Enquire page, provide your contact information and describe the type of property you are looking for.",
    },
    {
        category: "Enquiries",
        question: "Can I save properties for later?",
        answer: "The demonstration website includes a saved-property feature. Saved items are stored locally in your browser.",
    },
    {
        category: "Account",
        question: "How do I access the customer portal?",
        answer: "Select Login in the website header and choose Customer Login. You will be directed to the customer portal login page.",
    },
    {
        category: "Account",
        question: "How does Admin Login work?",
        answer: "Select Login in the website header and choose Admin Login. Access to the actual administration workspace requires a configured authentication system.",
    },
    {
        category: "General",
        question: "Does this website accept real bookings?",
        answer: "This version is a frontend demonstration. Forms save sample submissions in browser LocalStorage and do not send them to a live business system.",
    },
];

const categories = ["All", "Properties", "Enquiries", "Account", "General"];

export default function FAQsPage() {
    const [category, setCategory] = useState("All");
    const [search, setSearch] = useState("");
    const [active, setActive] = useState<number | null>(0);

    const filtered = useMemo(() => {
        return faqItems
            .map((item, index) => ({ ...item, originalIndex: index }))
            .filter((item) => category === "All" || item.category === category)
            .filter((item) =>
                `${item.question} ${item.answer}`.toLowerCase().includes(search.toLowerCase())
            );
    }, [category, search]);

    return (
        <main className="min-h-screen bg-[#101B29] text-[#F7F4EE]">
            <section className="border-b border-white/10 bg-[#14263D] px-5 py-20 text-center sm:px-8 lg:py-24">
                <p className="text-[10px] tracking-[0.25em] text-[#C6A36B]">HELP & INFORMATION</p>
                <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl">
                    Frequently Asked <span className="text-[#C6A36B]">Questions.</span>
                </h1>
                <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#B6C1CB]">
                    Find answers to common questions about properties, enquiries and the
                    Builders website experience.
                </p>
            </section>

            <section className="mx-auto max-w-4xl px-5 py-14 sm:px-8 lg:py-20">
                <label className="flex h-14 items-center gap-3 border border-[#344252] bg-[#14263D] px-5">
                    <Search size={18} className="text-[#C6A36B]" />
                    <input
                        value={search}
                        onChange={(event) => {
                            setSearch(event.target.value);
                            setActive(null);
                        }}
                        placeholder="Search your question..."
                        className="w-full bg-transparent text-sm outline-none placeholder:text-[#718091]"
                    />
                </label>

                <div className="mt-6 flex flex-wrap gap-2">
                    {categories.map((item) => (
                        <button
                            key={item}
                            type="button"
                            onClick={() => {
                                setCategory(item);
                                setActive(null);
                            }}
                            className={`border px-4 py-2 text-xs transition ${category === item
                                    ? "border-[#C6A36B] bg-[#C6A36B] text-[#14263D]"
                                    : "border-[#344252] text-[#AAB5C0] hover:border-[#C6A36B] hover:text-[#C6A36B]"
                                }`}
                        >
                            {item}
                        </button>
                    ))}
                </div>

                <div className="mt-9 space-y-3">
                    {filtered.map((item) => {
                        const isOpen = active === item.originalIndex;

                        return (
                            <div key={item.question} className="border border-[#344252] bg-[#14263D]/70">
                                <button
                                    type="button"
                                    onClick={() => setActive(isOpen ? null : item.originalIndex)}
                                    aria-expanded={isOpen}
                                    className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-6"
                                >
                                    <span>
                                        <span className="mb-2 block text-[9px] tracking-[0.18em] text-[#C6A36B]">
                                            {item.category.toUpperCase()}
                                        </span>
                                        <span className="font-display text-lg text-[#F7F4EE] sm:text-xl">
                                            {item.question}
                                        </span>
                                    </span>
                                    <ChevronDown
                                        size={19}
                                        className={`shrink-0 text-[#C6A36B] transition-transform duration-300 ${isOpen ? "rotate-180" : ""
                                            }`}
                                    />
                                </button>

                                <div
                                    className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                                        }`}
                                >
                                    <div className="overflow-hidden">
                                        <p className="border-t border-[#344252] px-5 py-5 text-sm leading-7 text-[#AAB5C0] sm:px-6">
                                            {item.answer}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}

                    {filtered.length === 0 && (
                        <div className="border border-dashed border-[#344252] py-14 text-center">
                            <Search className="mx-auto text-[#C6A36B]" size={28} />
                            <p className="mt-4 font-display text-xl">No matching questions</p>
                            <p className="mt-2 text-sm text-[#9BA7B3]">
                                Try a different search or category.
                            </p>
                        </div>
                    )}
                </div>
            </section>

            <section className="bg-[#234C3D] px-5 py-14 text-center">
                <MessageCircle className="mx-auto text-[#E5C994]" size={28} />
                <h2 className="mt-4 font-display text-3xl">Still Have a Question?</h2>
                <p className="mt-3 text-sm text-white/70">
                    Send us your question through the contact page.
                </p>
                <Link
                    href="/contact"
                    className="mt-6 inline-flex bg-[#C6A36B] px-7 py-4 text-xs font-semibold text-[#14263D] hover:bg-[#D8B982]"
                >
                    Contact Us
                </Link>
            </section>
        </main>
    );
}
