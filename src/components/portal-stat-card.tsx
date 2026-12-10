
"use client";

import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

type Props = {
    title: string;
    value: string;
    description: string;
    icon: LucideIcon;
    trend?: string;
};

export default function PortalStatCard({
    title,
    value,
    description,
    icon: Icon,
    trend,
}: Props) {
    return (
        <div className="group rounded-2xl border border-white/[0.07] bg-[#142236] p-5 transition duration-300 hover:-translate-y-1 hover:border-[var(--portal-accent)]/40 hover:bg-[#192A40]">
            <div className="flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--portal-accent)]/10 text-[var(--portal-accent)]">
                    <Icon size={20} strokeWidth={1.7} />
                </div>

                <ArrowUpRight
                    size={18}
                    className="text-slate-500 transition group-hover:text-[var(--portal-accent)]"
                />
            </div>

            <div className="mt-6">
                <p className="text-sm text-slate-400">{title}</p>

                <div className="mt-2 flex items-end gap-3">
                    <h3 className="text-3xl font-semibold tracking-tight text-[#F7F4EE]">
                        {value}
                    </h3>

                    {trend && (
                        <span className="mb-1 rounded-full bg-emerald-500/10 px-2 py-1 text-[10px] font-medium text-emerald-400">
                            {trend}
                        </span>
                    )}
                </div>

                <p className="mt-2 text-xs text-slate-500">
                    {description}
                </p>
            </div>
        </div>
    );
}
