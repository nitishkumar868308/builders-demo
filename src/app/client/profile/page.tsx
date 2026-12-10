
"use client";

import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Camera, Mail, Phone, UserRound, Save, ShieldCheck } from "lucide-react";
import toast from "react-hot-toast";
import { getClient, updateClient, type PortalClient } from "@/lib/client-portal";

const schema = Yup.object({
    name: Yup.string().trim().min(2).required("Name is required"),
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    phone: Yup.string().trim().min(7, "Enter a valid phone number").required("Phone is required"),
    company: Yup.string().trim().required("Please enter your organisation"),
});

const fieldClass =
    "mt-2 w-full rounded-xl border border-white/10 bg-[#0D1827] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[var(--portal-accent)]";

export default function ClientProfilePage() {
    const [client, setClient] = useState<PortalClient | null>(null);

    useEffect(() => {
        setClient(getClient());
    }, []);

    if (!client) {
        return <div className="p-10 text-center text-sm text-slate-400">Loading profile...</div>;
    }

    const initials = client.name
        .split(" ")
        .map((part) => part[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();

    return (
        <div className="space-y-7">
            <div>
                <p className="text-[10px] tracking-[0.2em] text-[var(--portal-accent)]">
                    ACCOUNT MANAGEMENT
                </p>
                <h1 className="mt-3 font-display text-3xl text-white sm:text-4xl">
                    My Profile
                </h1>
                <p className="mt-3 text-sm text-slate-400">
                    Manage your personal details and account information.
                </p>
            </div>

            <div className="grid gap-6 xl:grid-cols-[0.7fr_1.3fr]">
                <div className="space-y-5">
                    <div className="rounded-2xl border border-white/[0.07] bg-[#111F30] p-6">
                        <div className="flex flex-col items-center text-center">
                            <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-[var(--portal-accent)]/50 bg-[#25374C] text-2xl font-semibold text-[var(--portal-accent)]">
                                {initials}
                                <span className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full border-4 border-[#111F30] bg-[var(--portal-accent)] text-[#14263D]">
                                    <Camera size={13} />
                                </span>
                            </div>

                            <h2 className="mt-5 font-display text-2xl text-white">
                                {client.name}
                            </h2>
                            <p className="mt-1 text-xs text-slate-400">{client.email}</p>

                            <span className="mt-4 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-[10px] font-semibold text-emerald-400">
                                DEMO CLIENT ACCOUNT
                            </span>
                        </div>

                        <div className="mt-7 space-y-4 border-t border-white/[0.07] pt-5">
                            <div className="flex items-center justify-between text-xs">
                                <span className="text-slate-500">Account ID</span>
                                <span className="text-slate-300">{client.id}</span>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                                <span className="text-slate-500">Member Since</span>
                                <span className="text-slate-300">{client.joinedAt}</span>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                                <span className="text-slate-500">Account Type</span>
                                <span className="text-[var(--portal-accent)]">{client.company}</span>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-white/[0.07] bg-[#111F30] p-5">
                        <div className="flex items-center gap-3">
                            <ShieldCheck className="text-[var(--portal-accent)]" size={20} />
                            <h3 className="text-sm font-semibold text-white">
                                Account Information
                            </h3>
                        </div>
                        <p className="mt-3 text-xs leading-6 text-slate-400">
                            This is a frontend demonstration account. Profile
                            changes are saved in this browser only.
                        </p>
                    </div>
                </div>

                <div className="rounded-2xl border border-white/[0.07] bg-[#111F30] p-5 sm:p-8">
                    <div className="mb-7">
                        <p className="text-[10px] tracking-[0.18em] text-[var(--portal-accent)]">
                            PERSONAL DETAILS
                        </p>
                        <h2 className="mt-2 font-display text-2xl text-white">
                            Edit Your Information
                        </h2>
                    </div>

                    <Formik
                        enableReinitialize
                        initialValues={{
                            name: client.name,
                            email: client.email,
                            phone: client.phone,
                            company: client.company,
                        }}
                        validationSchema={schema}
                        onSubmit={(values, helpers) => {
                            try {
                                const updated = updateClient(values);
                                setClient(updated);
                                toast.success("Profile updated successfully.");
                            } catch {
                                toast.error("Unable to update your profile.");
                            } finally {
                                helpers.setSubmitting(false);
                            }
                        }}
                    >
                        {({ isSubmitting }) => (
                            <Form className="space-y-5">
                                <div>
                                    <label className="text-xs text-slate-300">Full Name *</label>
                                    <div className="relative">
                                        <UserRound size={16} className="absolute left-4 top-[26px] text-slate-500" />
                                        <Field name="name" className={`${fieldClass} pl-11`} />
                                    </div>
                                    <ErrorMessage name="name" component="p" className="mt-1 text-xs text-rose-400" />
                                </div>

                                <div>
                                    <label className="text-xs text-slate-300">Email Address *</label>
                                    <div className="relative">
                                        <Mail size={16} className="absolute left-4 top-[26px] text-slate-500" />
                                        <Field name="email" type="email" className={`${fieldClass} pl-11`} />
                                    </div>
                                    <ErrorMessage name="email" component="p" className="mt-1 text-xs text-rose-400" />
                                </div>

                                <div>
                                    <label className="text-xs text-slate-300">Phone Number *</label>
                                    <div className="relative">
                                        <Phone size={16} className="absolute left-4 top-[26px] text-slate-500" />
                                        <Field name="phone" className={`${fieldClass} pl-11`} />
                                    </div>
                                    <ErrorMessage name="phone" component="p" className="mt-1 text-xs text-rose-400" />
                                </div>

                                <div>
                                    <label className="text-xs text-slate-300">Organisation / Account Type *</label>
                                    <Field name="company" className={fieldClass} />
                                    <ErrorMessage name="company" component="p" className="mt-1 text-xs text-rose-400" />
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--portal-accent)] px-5 py-4 text-xs font-bold text-[#14263D] hover:brightness-110 disabled:opacity-50"
                                >
                                    <Save size={16} />
                                    {isSubmitting ? "Saving..." : "Save Profile Changes"}
                                </button>
                            </Form>
                        )}
                    </Formik>
                </div>
            </div>
        </div>
    );
}
