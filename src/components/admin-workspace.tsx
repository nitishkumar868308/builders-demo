
"use client";

import { useEffect, useMemo, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import {
    Plus, Search, SlidersHorizontal, Pencil, Trash2, Eye,
    X, Download, RefreshCw, ChevronDown, Building2,
    Users, CalendarDays, MessageSquare, TrendingUp,
    Wallet, CheckCircle2, Clock3, AlertCircle, FileText,
    ArrowUpRight, BarChart3, PieChart, Activity,
} from "lucide-react";
import toast from "react-hot-toast";
import {
    adminModules,
    type AdminField,
    type AdminRecord,
} from "@/lib/admin-workspace-data";

type Props = { section: string };

const STORAGE_KEY = "Builders-admin-workspace-v1";

const statusStyles: Record<string, string> = {
    Active: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    Available: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    Published: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    Completed: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    Confirmed: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    Contacted: "bg-sky-500/10 text-sky-400 border-sky-500/20",
    Qualified: "bg-violet-500/10 text-violet-400 border-violet-500/20",
    Reserved: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    "Under Construction": "bg-amber-500/10 text-amber-400 border-amber-500/20",
    Planning: "bg-sky-500/10 text-sky-400 border-sky-500/20",
    New: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    Unread: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    Draft: "bg-slate-500/10 text-slate-400 border-slate-500/20",
    Pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    "Coming Soon": "bg-violet-500/10 text-violet-400 border-violet-500/20",
    Sold: "bg-slate-500/10 text-slate-400 border-slate-500/20",
    Inactive: "bg-slate-500/10 text-slate-400 border-slate-500/20",
    Cancelled: "bg-rose-500/10 text-rose-400 border-rose-500/20",
    Closed: "bg-slate-500/10 text-slate-400 border-slate-500/20",
    Archived: "bg-slate-500/10 text-slate-400 border-slate-500/20",
    Suspended: "bg-rose-500/10 text-rose-400 border-rose-500/20",
};

function readStore(): Record<string, AdminRecord[]> {
    if (typeof window === "undefined") return {};
    try {
        const value = localStorage.getItem(STORAGE_KEY);
        return value ? JSON.parse(value) : {};
    } catch {
        return {};
    }
}

function saveStore(data: Record<string, AdminRecord[]>) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
        toast.error("Could not save demo data in this browser.");
    }
}

function makeId() {
    return `AG-${Date.now().toString().slice(-8)}`;
}

function StatusBadge({ status }: { status: string }) {
    return (
        <span className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] font-semibold ${statusStyles[status] ?? "border-white/10 bg-white/5 text-slate-300"}`}>
            <span className="mr-1.5 mt-1 h-1.5 w-1.5 rounded-full bg-current" />
            {status}
        </span>
    );
}

function AdminModal({
    open, title, onClose, children, wide = false,
}: {
    open: boolean;
    title: string;
    onClose: () => void;
    children: React.ReactNode;
    wide?: boolean;
}) {
    useEffect(() => {
        if (!open) return;
        const onKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };
        document.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [open, onClose]);

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/75 p-3 backdrop-blur-sm sm:p-6"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}>
            <div className={`my-auto w-full ${wide ? "max-w-3xl" : "max-w-xl"} overflow-hidden rounded-2xl border border-white/10 bg-[#15191f] shadow-2xl`}>
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
                    <h2 className="text-lg font-semibold text-white">{title}</h2>
                    <button onClick={onClose} className="rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white" aria-label="Close">
                        <X size={18} />
                    </button>
                </div>
                <div className="max-h-[78vh] overflow-y-auto p-5 sm:p-6">{children}</div>
            </div>
        </div>
    );
}

function FieldControl({ field }: { field: AdminField }) {
    const base = "mt-2 w-full rounded-xl border border-white/10 bg-[#10141a] px-3.5 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[var(--admin-accent)] focus:ring-2 focus:ring-[var(--admin-accent)]/10";

    return (
        <div>
            <label className="text-xs font-semibold text-slate-300">{field.label}</label>
            {field.type === "textarea" ? (
                <Field as="textarea" name={field.key} rows={4} placeholder={field.placeholder} className={`${base} resize-y`} />
            ) : field.type === "select" ? (
                <Field as="select" name={field.key} className={base}>
                    <option value="">Select {field.label.toLowerCase()}</option>
                    {(field.options ?? []).map((option) => <option key={option} value={option}>{option}</option>)}
                </Field>
            ) : (
                <Field name={field.key} type={field.type ?? "text"} placeholder={field.placeholder} className={base} />
            )}
            <ErrorMessage name={field.key} component="p" className="mt-1.5 text-xs text-rose-400" />
        </div>
    );
}

function RecordForm({
    fields, record, onSave, onCancel,
}: {
    fields: AdminField[];
    record?: AdminRecord | null;
    onSave: (values: Record<string, string>) => void;
    onCancel: () => void;
}) {
    const initialValues = Object.fromEntries(
        fields.map((field) => [field.key, String(record?.[field.key] ?? "")])
    );

    const validationShape = Object.fromEntries(
        fields.map((field) => [
            field.key,
            field.key === "name"
                ? Yup.string().trim().required("This field is required")
                : field.type === "email"
                    ? Yup.string().email("Enter a valid email").nullable()
                    : Yup.string().nullable(),
        ])
    );

    return (
        <Formik
            enableReinitialize
            initialValues={initialValues}
            validationSchema={Yup.object().shape(validationShape)}
            onSubmit={(values) => onSave(values)}
        >
            {({ isSubmitting }) => (
                <Form className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                        {fields.map((field) => (
                            <div key={field.key} className={field.type === "textarea" ? "sm:col-span-2" : ""}>
                                <FieldControl field={field} />
                            </div>
                        ))}
                    </div>
                    <div className="flex flex-col-reverse gap-2 border-t border-white/10 pt-5 sm:flex-row sm:justify-end">
                        <button type="button" onClick={onCancel} className="rounded-xl border border-white/10 px-5 py-3 text-sm font-medium text-slate-300 hover:bg-white/5">
                            Cancel
                        </button>
                        <button type="submit" disabled={isSubmitting} className="rounded-xl bg-[var(--admin-accent)] px-5 py-3 text-sm font-bold text-[#171717] transition hover:brightness-110 disabled:opacity-50">
                            Save changes
                        </button>
                    </div>
                </Form>
            )}
        </Formik>
    );
}

function ConfirmDelete({
    open, name, onCancel, onConfirm,
}: {
    open: boolean;
    name: string;
    onCancel: () => void;
    onConfirm: () => void;
}) {
    return (
        <AdminModal open={open} title="Delete record?" onClose={onCancel}>
            <div className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-400">
                    <Trash2 size={24} />
                </div>
                <p className="text-sm leading-6 text-slate-300">
                    Are you sure you want to delete <strong className="text-white">{name}</strong>?
                    This action will remove it from this browser's demo data.
                </p>
                <div className="mt-6 flex justify-center gap-3">
                    <button onClick={onCancel} className="rounded-xl border border-white/10 px-5 py-2.5 text-sm text-slate-300 hover:bg-white/5">Cancel</button>
                    <button onClick={onConfirm} className="rounded-xl bg-rose-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-rose-400">Delete record</button>
                </div>
            </div>
        </AdminModal>
    );
}

function MetricCard({
    label, value, note, icon: Icon, trend,
}: {
    label: string; value: string; note: string;
    icon: React.ElementType; trend: string;
}) {
    return (
        <div className="rounded-2xl border border-white/[0.07] bg-[#171c23] p-5">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-xs font-medium text-slate-400">{label}</p>
                    <p className="mt-3 text-2xl font-bold tracking-tight text-white">{value}</p>
                </div>
                <div className="rounded-xl bg-[var(--admin-accent)]/10 p-3 text-[var(--admin-accent)]"><Icon size={19} /></div>
            </div>
            <p className="mt-3 text-xs text-slate-500"><span className="mr-1 font-semibold text-emerald-400">{trend}</span>{note}</p>
        </div>
    );
}

export default function AdminWorkspace({ section }: Props) {
    const moduleKey = section === "analytics" ? "analytics" : section;
    const module = adminModules[moduleKey];

    const [records, setRecords] = useState<AdminRecord[]>([]);
    const [hydrated, setHydrated] = useState(false);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [modal, setModal] = useState<"add" | "edit" | "view" | null>(null);
    const [selected, setSelected] = useState<AdminRecord | null>(null);
    const [deleteTarget, setDeleteTarget] = useState<AdminRecord | null>(null);

    useEffect(() => {
        const stored = readStore();
        setRecords(stored[moduleKey] ?? module?.records ?? []);
        setHydrated(true);
    }, [moduleKey]);

    useEffect(() => {
        if (!hydrated) return;
        const stored = readStore();
        saveStore({ ...stored, [moduleKey]: records });
    }, [records, moduleKey, hydrated]);

    const filteredRecords = useMemo(() => {
        return records.filter((record) => {
            const text = Object.values(record).join(" ").toLowerCase();
            const matchesSearch = text.includes(search.toLowerCase());
            const matchesFilter = filter === "All" || record.status === filter;
            return matchesSearch && matchesFilter;
        });
    }, [records, search, filter]);

    const statuses = useMemo(
        () => ["All", ...Array.from(new Set(records.map((item) => item.status))).filter(Boolean)],
        [records]
    );

    if (!module) {
        return (
            <div className="rounded-2xl border border-white/10 bg-[#171c23] p-10 text-center">
                <AlertCircle className="mx-auto mb-3 text-amber-400" size={30} />
                <h1 className="text-xl font-semibold text-white">Page not found</h1>
                <p className="mt-2 text-sm text-slate-400">This Admin Panel section does not exist.</p>
            </div>
        );
    }

    const openAdd = () => {
        setSelected(null);
        setModal("add");
    };

    const openEdit = (record: AdminRecord) => {
        setSelected(record);
        setModal("edit");
    };

    const saveRecord = (values: Record<string, string>) => {
        if (modal === "edit" && selected) {
            setRecords((current) => current.map((item) =>
                item.id === selected.id ? { ...item, ...values } : item
            ));
            toast.success(`${module.singular} updated successfully`);
        } else {
            const newRecord = { id: makeId(), status: "Active", ...values } as AdminRecord;
            setRecords((current) => [newRecord, ...current]);
            toast.success(`${module.singular} added successfully`);
        }
        setModal(null);
        setSelected(null);
    };

    const deleteRecord = () => {
        if (!deleteTarget) return;
        setRecords((current) => current.filter((item) => item.id !== deleteTarget.id));
        toast.success("Record deleted");
        setDeleteTarget(null);
    };

    const exportCsv = () => {
        const columns = module.fields.map((field) => field.key);
        const header = ["id", ...columns];
        const rows = records.map((record) =>
            header.map((key) => `"${String(record[key] ?? "").replaceAll('"', '""')}"`).join(",")
        );
        const csv = [header.join(","), ...rows].join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `Builders-${moduleKey}.csv`;
        link.click();
        URL.revokeObjectURL(url);
        toast.success("CSV export prepared");
    };

    const displayFields = module.fields.length
        ? module.fields.filter((field) => ["name", "category", "location", "amount", "email", "role", "date", "status"].includes(field.key))
        : [];

    return (
        <div className="space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--admin-accent)]">
                        <span>Builders workspace</span><span className="text-slate-600">/</span><span>Management</span>
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">{module.title}</h1>
                    <p className="mt-2 max-w-2xl text-sm text-slate-400">{module.subtitle}</p>
                    <p className="mt-2 text-[10px] font-medium uppercase tracking-wider text-amber-400/80">Demo workspace · Illustrative data only</p>
                </div>
                <div className="flex flex-wrap gap-2">
                    <button onClick={exportCsv} className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-white/5">
                        <Download size={16} /> Export CSV
                    </button>
                    {!module.readOnly && (
                        <button onClick={openAdd} className="inline-flex items-center gap-2 rounded-xl bg-[var(--admin-accent)] px-4 py-3 text-sm font-bold text-[#171717] transition hover:brightness-110">
                            <Plus size={17} /> Add {module.singular}
                        </button>
                    )}
                </div>
            </div>

            {moduleKey === "analytics" ? (
                <div className="space-y-5">
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        <MetricCard label="Total developments" value="08" note="Illustrative projects" icon={Building2} trend="+2" />
                        <MetricCard label="Property listings" value="124" note="Demo listing records" icon={Wallet} trend="+12" />
                        <MetricCard label="Total enquiries" value="86" note="Sample enquiries" icon={MessageSquare} trend="+18%" />
                        <MetricCard label="Site visits" value="32" note="Sample appointments" icon={CalendarDays} trend="+8" />
                    </div>
                    <div className="grid gap-5 xl:grid-cols-3">
                        <div className="rounded-2xl border border-white/[0.07] bg-[#171c23] p-5 xl:col-span-2">
                            <div className="flex items-center justify-between">
                                <div><h2 className="font-semibold text-white">Enquiry performance</h2><p className="mt-1 text-xs text-slate-500">Illustrative monthly enquiry volume</p></div>
                                <BarChart3 className="text-[var(--admin-accent)]" size={20} />
                            </div>
                            <div className="mt-8 flex h-56 items-end gap-3 sm:gap-5">
                                {[34, 48, 41, 65, 53, 78, 61, 88, 69, 95, 73, 82].map((height, index) => (
                                    <div key={index} className="flex h-full flex-1 flex-col justify-end gap-2">
                                        <div className="w-full rounded-t-md bg-[var(--admin-accent)]/80 transition-all hover:opacity-70" style={{ height: `${height}%` }} />
                                        <span className="text-center text-[9px] text-slate-500">{["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][index]}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="rounded-2xl border border-white/[0.07] bg-[#171c23] p-5">
                            <div className="flex items-center justify-between"><div><h2 className="font-semibold text-white">Portfolio status</h2><p className="mt-1 text-xs text-slate-500">Sample distribution</p></div><PieChart className="text-[var(--admin-accent)]" size={20} /></div>
                            <div className="mx-auto my-7 flex h-40 w-40 items-center justify-center rounded-full" style={{ background: "conic-gradient(var(--admin-accent) 0 48%, #4e9a78 48% 73%, #64748b 73% 88%, #b77945 88% 100%)" }}>
                                <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-[#171c23]"><strong className="text-2xl text-white">124</strong><span className="text-[10px] text-slate-500">Units</span></div>
                            </div>
                            <div className="space-y-3 text-xs">
                                {[["Available", "48%", "var(--admin-accent)"], ["Reserved", "25%", "#4e9a78"], ["Sold", "15%", "#64748b"], ["Coming soon", "12%", "#b77945"]].map(([label, value, color]) => (
                                    <div key={label} className="flex items-center justify-between"><span className="flex items-center gap-2 text-slate-400"><i className="h-2 w-2 rounded-full" style={{ background: color }} />{label}</span><strong className="text-white">{value}</strong></div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="rounded-2xl border border-white/[0.07] bg-[#171c23] p-5">
                        <h2 className="font-semibold text-white">Performance overview</h2>
                        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {[["Lead conversion", "24%"], ["Average response", "2.4 hrs"], ["Visit completion", "78%"], ["Client satisfaction", "4.8/5"]].map(([label, value]) => <div key={label} className="rounded-xl bg-white/[0.03] p-4"><p className="text-xs text-slate-500">{label}</p><p className="mt-2 text-xl font-bold text-white">{value}</p></div>)}
                        </div>
                    </div>
                    <p className="text-xs text-slate-500">All analytics figures above are sample values for the website demonstration, not actual company performance.</p>
                </div>
            ) : (
                <>
                    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                        <MetricCard label="Total records" value={String(records.length).padStart(2, "0")} note="In this demo section" icon={FileText} trend="Demo" />
                        <MetricCard label="Active / published" value={String(records.filter((item) => ["Active", "Available", "Published", "Confirmed"].includes(item.status)).length).padStart(2, "0")} note="Current status" icon={CheckCircle2} trend="Live" />
                        <MetricCard label="Pending / review" value={String(records.filter((item) => ["Pending", "New", "Planning", "Draft", "Scheduled", "Unread"].includes(item.status)).length).padStart(2, "0")} note="Needs attention" icon={Clock3} trend="Review" />
                        <MetricCard label="Last updated" value="Today" note="Local demo workspace" icon={Activity} trend="Local" />
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#171c23]">
                        <div className="flex flex-col gap-3 border-b border-white/[0.07] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                            <div><h2 className="font-semibold text-white">All {module.title}</h2><p className="mt-1 text-xs text-slate-500">{filteredRecords.length} records shown</p></div>
                            <div className="flex flex-col gap-2 sm:flex-row">
                                <div className="relative">
                                    <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                                    <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search records..." className="w-full rounded-xl border border-white/10 bg-[#10141a] py-2.5 pl-9 pr-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-[var(--admin-accent)] sm:w-56" />
                                </div>
                                <div className="relative">
                                    <SlidersHorizontal size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                                    <select value={filter} onChange={(event) => setFilter(event.target.value)} className="w-full appearance-none rounded-xl border border-white/10 bg-[#10141a] py-2.5 pl-9 pr-8 text-sm text-slate-300 outline-none focus:border-[var(--admin-accent)] sm:w-40">
                                        {statuses.map((status) => <option key={status}>{status}</option>)}
                                    </select>
                                    <ChevronDown size={13} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500" />
                                </div>
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[760px] text-left">
                                <thead className="bg-white/[0.025]">
                                    <tr>
                                        <th className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">Record</th>
                                        {displayFields.filter((field) => field.key !== "name" && field.key !== "description").map((field) => (
                                            <th key={field.key} className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">{field.label}</th>
                                        ))}
                                        <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">Status</th>
                                        <th className="px-5 py-3 text-right text-[10px] font-bold uppercase tracking-wider text-slate-500">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/[0.05]">
                                    {filteredRecords.map((record) => (
                                        <tr key={record.id} className="transition hover:bg-white/[0.025]">
                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--admin-accent)]/10 text-xs font-bold text-[var(--admin-accent)]">{record.name.slice(0, 2).toUpperCase()}</div>
                                                    <div><p className="max-w-[210px] truncate text-sm font-semibold text-white">{record.name}</p><p className="mt-1 text-[10px] text-slate-500">{record.id}</p></div>
                                                </div>
                                            </td>
                                            {displayFields.filter((field) => field.key !== "name" && field.key !== "description").map((field) => (
                                                <td key={field.key} className="px-4 py-4 text-xs text-slate-400">{record[field.key] || "—"}</td>
                                            ))}
                                            <td className="px-4 py-4"><StatusBadge status={record.status} /></td>
                                            <td className="px-5 py-4">
                                                <div className="flex justify-end gap-1">
                                                    <button title="View" onClick={() => { setSelected(record); setModal("view"); }} className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white"><Eye size={15} /></button>
                                                    {!module.readOnly && <button title="Edit" onClick={() => openEdit(record)} className="rounded-lg p-2 text-slate-400 hover:bg-[var(--admin-accent)]/10 hover:text-[var(--admin-accent)]"><Pencil size={15} /></button>}
                                                    {!module.readOnly && <button title="Delete" onClick={() => setDeleteTarget(record)} className="rounded-lg p-2 text-slate-400 hover:bg-rose-500/10 hover:text-rose-400"><Trash2 size={15} /></button>}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    {filteredRecords.length === 0 && (
                                        <tr><td colSpan={displayFields.length + 2} className="px-5 py-14 text-center">
                                            <Search className="mx-auto mb-3 text-slate-600" size={25} />
                                            <p className="text-sm font-medium text-slate-300">No records found</p>
                                            <p className="mt-1 text-xs text-slate-500">Try another search or change the filter.</p>
                                        </td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                        <div className="flex flex-col gap-2 border-t border-white/[0.07] px-5 py-3 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
                            <span>Showing {filteredRecords.length} of {records.length} records</span>
                            <button onClick={() => { setSearch(""); setFilter("All"); }} className="inline-flex items-center gap-2 self-start hover:text-[var(--admin-accent)] sm:self-auto"><RefreshCw size={13} /> Reset filters</button>
                        </div>
                    </div>
                </>
            )}

            <AdminModal open={modal === "add" || modal === "edit"} title={`${modal === "edit" ? "Edit" : "Add"} ${module.singular}`} onClose={() => setModal(null)} wide>
                <RecordForm fields={module.fields} record={selected} onSave={saveRecord} onCancel={() => setModal(null)} />
            </AdminModal>

            <AdminModal open={modal === "view"} title={`${module.singular} details`} onClose={() => setModal(null)} wide>
                {selected && (
                    <div className="space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white/[0.03] p-4">
                            <div><p className="text-lg font-semibold text-white">{selected.name}</p><p className="mt-1 text-xs text-slate-500">{selected.id}</p></div>
                            <StatusBadge status={selected.status} />
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2">
                            {module.fields.map((field) => (
                                <div key={field.key} className={field.type === "textarea" ? "sm:col-span-2" : ""}>
                                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{field.label}</p>
                                    <p className="mt-1.5 whitespace-pre-wrap text-sm text-slate-200">{selected[field.key] || "—"}</p>
                                </div>
                            ))}
                        </div>
                        <div className="flex justify-end border-t border-white/10 pt-4">
                            <button onClick={() => setModal(null)} className="rounded-xl border border-white/10 px-5 py-2.5 text-sm text-slate-300 hover:bg-white/5">Close</button>
                        </div>
                    </div>
                )}
            </AdminModal>

            <ConfirmDelete open={!!deleteTarget} name={deleteTarget?.name ?? ""} onCancel={() => setDeleteTarget(null)} onConfirm={deleteRecord} />
        </div>
    );
}
