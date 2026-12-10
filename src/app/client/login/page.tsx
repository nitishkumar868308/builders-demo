
"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { ArrowLeft, ArrowRight, LockKeyhole, Mail, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { getClient, loginClient } from "@/lib/client-portal";

const schema = Yup.object({
    email: Yup.string()
        .email("Enter a valid email address")
        .required("Email is required"),
    password: Yup.string()
        .min(4, "Password must contain at least 4 characters")
        .required("Password is required"),
});

const fieldClass =
    "mt-2 w-full rounded-xl border border-white/10 bg-[#0D1827] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[var(--portal-accent)]";

export default function ClientLoginPage() {
    const router = useRouter();

    useEffect(() => {
        if (getClient()) {
            router.replace("/client");
        }
    }, [router]);

    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#091321] px-4 py-10">
            <div className="pointer-events-none absolute -left-40 -top-40 h-[450px] w-[450px] rounded-full bg-[var(--portal-accent)]/[0.07] blur-[110px]" />
            <div className="pointer-events-none absolute -bottom-40 -right-40 h-[450px] w-[450px] rounded-full bg-blue-500/[0.06] blur-[110px]" />

            <div className="relative z-10 grid w-full max-w-[1100px] overflow-hidden rounded-3xl border border-white/10 bg-[#111F30] shadow-2xl lg:grid-cols-2">
                {/* Brand panel */}
                <div className="relative hidden min-h-[650px] flex-col justify-between overflow-hidden p-10 lg:flex">
                    <img
                        src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85"
                        alt="Modern architectural property"
                        className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-[#0B1421]/95 via-[#0B1421]/70 to-[#0B1421]/30" />

                    <Link href="/" className="relative z-10 flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--portal-accent)] text-xl font-bold text-[#14263D]">
                            A
                        </div>
                        <div>
                            <p className="font-display text-xl tracking-[0.15em] text-white">
                                Builders
                            </p>
                            <p className="text-[9px] tracking-[0.25em] text-white/60">
                                CONSULTING GROUP
                            </p>
                        </div>
                    </Link>

                    <div className="relative z-10 max-w-md">
                        <p className="text-[10px] font-semibold tracking-[0.2em] text-[var(--portal-accent)]">
                            YOUR PROPERTY JOURNEY
                        </p>
                        <h1 className="mt-5 font-display text-5xl leading-[1.12] text-white">
                            A more personal way to manage your property interests.
                        </h1>
                        <p className="mt-6 text-sm leading-7 text-white/65">
                            Explore property concepts, follow your enquiries and
                            keep your property conversations organised in one place.
                        </p>
                    </div>

                    <div className="relative z-10 flex items-center justify-between border-t border-white/20 pt-5 text-[10px] text-white/50">
                        <span>Builders CLIENT EXPERIENCE</span>
                        <span>ILLUSTRATIVE DEMO</span>
                    </div>
                </div>

                {/* Login form */}
                <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-14">
                    <Link
                        href="/"
                        className="mb-10 inline-flex w-fit items-center gap-2 text-xs text-slate-400 transition hover:text-[var(--portal-accent)]"
                    >
                        <ArrowLeft size={14} /> Back to website
                    </Link>

                    <div className="mb-8 lg:hidden">
                        <p className="font-display text-2xl tracking-[0.15em] text-white">
                            Builders
                        </p>
                        <p className="mt-1 text-[9px] tracking-[0.25em] text-slate-500">
                            CLIENT PORTAL
                        </p>
                    </div>

                    <div className="mb-8">
                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--portal-accent)]/10 text-[var(--portal-accent)]">
                            <LockKeyhole size={22} />
                        </div>

                        <p className="text-[10px] font-semibold tracking-[0.2em] text-[var(--portal-accent)]">
                            CLIENT ACCESS
                        </p>

                        <h2 className="mt-3 font-display text-3xl text-white sm:text-4xl">
                            Welcome back.
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-slate-400">
                            Sign in to access your personal property workspace.
                        </p>
                    </div>

                    <Formik
                        initialValues={{
                            email: "james.anderson@example.com",
                            password: "demo123",
                        }}
                        validationSchema={schema}
                        onSubmit={async (values, helpers) => {
                            try {
                                loginClient(values.email, values.password);
                                toast.success("Welcome to your client workspace.");
                                router.replace("/client");
                            } catch (error) {
                                toast.error(
                                    error instanceof Error
                                        ? error.message
                                        : "Unable to sign in."
                                );
                            } finally {
                                helpers.setSubmitting(false);
                            }
                        }}
                    >
                        {({ isSubmitting }) => (
                            <Form className="space-y-5">
                                <div>
                                    <label className="text-xs font-medium text-slate-300">
                                        Email Address
                                    </label>
                                    <div className="relative">
                                        <Mail
                                            size={16}
                                            className="absolute left-4 top-[26px] text-slate-500"
                                        />
                                        <Field
                                            type="email"
                                            name="email"
                                            placeholder="you@example.com"
                                            className={`${fieldClass} pl-11`}
                                        />
                                    </div>
                                    <ErrorMessage
                                        name="email"
                                        component="p"
                                        className="mt-1.5 text-xs text-rose-400"
                                    />
                                </div>

                                <div>
                                    <label className="text-xs font-medium text-slate-300">
                                        Password
                                    </label>
                                    <div className="relative">
                                        <LockKeyhole
                                            size={16}
                                            className="absolute left-4 top-[26px] text-slate-500"
                                        />
                                        <Field
                                            type="password"
                                            name="password"
                                            placeholder="Enter your password"
                                            className={`${fieldClass} pl-11`}
                                        />
                                    </div>
                                    <ErrorMessage
                                        name="password"
                                        component="p"
                                        className="mt-1.5 text-xs text-rose-400"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="flex w-full items-center justify-center gap-3 rounded-xl bg-[var(--portal-accent)] px-5 py-4 text-xs font-bold text-[#14263D] transition hover:brightness-110 disabled:opacity-50"
                                >
                                    {isSubmitting ? "Signing in..." : "Sign In to Workspace"}
                                    <ArrowRight size={16} />
                                </button>
                            </Form>
                        )}
                    </Formik>

                    <div className="mt-7 rounded-xl border border-[var(--portal-accent)]/20 bg-[var(--portal-accent)]/[0.06] p-4">
                        <div className="flex items-center gap-2 text-[var(--portal-accent)]">
                            <ShieldCheck size={16} />
                            <span className="text-[10px] font-semibold tracking-wider">
                                DEMO ACCESS
                            </span>
                        </div>
                        <p className="mt-2 text-[11px] leading-5 text-slate-400">
                            Email: james.anderson@example.com
                            <br />
                            Password: demo123
                        </p>
                        <p className="mt-2 text-[10px] leading-5 text-slate-500">
                            Demo login accepts any valid email and a password of
                            at least 4 characters. This is not production authentication.
                        </p>
                    </div>

                    <p className="mt-8 text-center text-[10px] leading-5 text-slate-600">
                        © 2026 Builders Consulting Group. Client portal demonstration.
                    </p>
                </div>
            </div>
        </main>
    );
}
