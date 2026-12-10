
"use client";

import { Check, Palette, RotateCcw, ShieldCheck, Moon } from "lucide-react";
import toast from "react-hot-toast";
import {
    portalAccents,
    usePortalTheme,
    type PortalAccent,
} from "@/components/portal-theme-provider";

export default function ClientSettingsPage() {
    const { accent, setAccent } = usePortalTheme();

    const handleChange = (value: PortalAccent) => {
        setAccent(value);
        toast.success("Client Portal colour updated.");
    };

    return (
        <div className="space-y-7">
            <div>
                <p className="text-[10px] tracking-[0.2em] text-[var(--portal-accent)]">
                    PERSONAL PREFERENCES
                </p>
                <h1 className="mt-3 font-display text-3xl text-white sm:text-4xl">
                    Workspace Settings
                </h1>
                <p className="mt-3 text-sm text-slate-400">
                    Personalise the appearance of your Builders client workspace.
                </p>
            </div>

            <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
                <div className="space-y-6">
                    <section className="rounded-2xl border border-white/[0.07] bg-[#111F30] p-6 sm:p-8">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--portal-accent)]/10 text-[var(--portal-accent)]">
                                <Palette size={20} />
                            </div>
                            <div>
                                <h2 className="text-base font-semibold text-white">
                                    Accent Colour
                                </h2>
                                <p className="mt-1 text-xs text-slate-500">
                                    Select your preferred workspace highlight colour.
                                </p>
                            </div>
                        </div>

                        <div className="mt-7 grid gap-3 sm:grid-cols-2">
                            {(Object.entries(portalAccents) as [PortalAccent, { label: string; value: string }][]).map(
                                ([key, item]) => {
                                    const active = accent === key;

                                    return (
                                        <button
                                            key={key}
                                            onClick={() => handleChange(key)}
                                            className={`flex items-center gap-3 rounded-xl border p-4 text-left transition ${active
                                                    ? "border-[var(--portal-accent)] bg-[var(--portal-accent)]/[0.07]"
                                                    : "border-white/10 bg-[#0D1827] hover:border-white/20"
                                                }`}
                                        >
                                            <span
                                                className="flex h-9 w-9 items-center justify-center rounded-full"
                                                style={{ backgroundColor: item.value }}
                                            >
                                                {active && <Check size={17} className="text-[#14263D]" />}
                                            </span>

                                            <span className="flex-1">
                                                <span className="block text-xs font-semibold text-white">
                                                    {item.label}
                                                </span>
                                                <span className="mt-1 block text-[10px] text-slate-500">
                                                    {item.value}
                                                </span>
                                            </span>

                                            {active && (
                                                <span className="text-[9px] font-bold tracking-wider text-[var(--portal-accent)]">
                                                    ACTIVE
                                                </span>
                                            )}
                                        </button>
                                    );
                                }
                            )}
                        </div>

                        <button
                            onClick={() => handleChange("champagne")}
                            className="mt-6 inline-flex items-center gap-2 text-xs text-slate-400 transition hover:text-[var(--portal-accent)]"
                        >
                            <RotateCcw size={14} /> Reset to default colour
                        </button>
                    </section>

                    <section className="rounded-2xl border border-white/[0.07] bg-[#111F30] p-6 sm:p-8">
                        <div className="flex items-center gap-3">
                            <Moon size={20} className="text-[var(--portal-accent)]" />
                            <div>
                                <h2 className="text-base font-semibold text-white">
                                    Appearance
                                </h2>
                                <p className="mt-1 text-xs text-slate-500">
                                    Workspace display preference.
                                </p>
                            </div>
                        </div>

                        <div className="mt-5 flex items-center justify-between rounded-xl border border-white/10 bg-[#0D1827] p-4">
                            <div>
                                <p className="text-sm font-medium text-white">
                                    Dark Mode
                                </p>
                                <p className="mt-1 text-xs text-slate-500">
                                    Premium dark appearance is enabled.
                                </p>
                            </div>
                            <span className="rounded-full bg-[var(--portal-accent)]/10 px-3 py-1.5 text-[10px] font-semibold text-[var(--portal-accent)]">
                                ACTIVE
                            </span>
                        </div>
                    </section>
                </div>

                <aside className="h-fit rounded-2xl border border-white/[0.07] bg-[#111F30] p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--portal-accent)]/10 text-[var(--portal-accent)]">
                        <ShieldCheck size={22} />
                    </div>
                    <h2 className="mt-5 font-display text-2xl text-white">
                        Your Preferences
                    </h2>
                    <p className="mt-3 text-xs leading-6 text-slate-400">
                        Your Client Portal appearance preferences are stored
                        locally in this browser. They do not affect the separate
                        Admin Panel.
                    </p>

                    <div className="mt-6 space-y-4 border-t border-white/[0.07] pt-5">
                        <div className="flex justify-between text-xs">
                            <span className="text-slate-500">Colour scheme</span>
                            <span className="text-slate-200">Dark</span>
                        </div>
                        <div className="flex justify-between text-xs">
                            <span className="text-slate-500">Accent colour</span>
                            <span className="text-[var(--portal-accent)]">
                                {portalAccents[accent].label}
                            </span>
                        </div>
                        <div className="flex justify-between text-xs">
                            <span className="text-slate-500">Storage</span>
                            <span className="text-slate-200">This browser</span>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
}
