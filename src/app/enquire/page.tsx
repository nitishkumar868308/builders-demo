
"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import {
    ArrowUpRight,
    CalendarDays,
    LoaderCircle,
    Building2,
    CheckCircle2,
} from "lucide-react";
import toast from "react-hot-toast";
import { saveLead } from "@/lib/save-lead";

const schema = Yup.object({
    name: Yup.string().trim().min(2, "Enter your full name").required("Name is required"),
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    phone: Yup.string().trim().min(7, "Enter a valid phone number").required("Phone is required"),
    subject: Yup.string().trim().required("Please select an enquiry type"),
    message: Yup.string().trim().min(10, "Please provide more details").required("Message is required"),
});

const inputClass =
    "mt-2 w-full border border-[#344252] bg-[#101B29] px-4 py-3.5 text-sm text-[#F7F4EE] outline-none transition placeholder:text-[#718091] focus:border-[#C6A36B]";

function EnquiryForm() {
    const searchParams = useSearchParams();
    const property = searchParams.get("property") || "";
    const service = searchParams.get("service") || "";
    const isVisit = searchParams.get("visit") === "true";

    const initialSubject = isVisit
        ? "Site Visit Request"
        : property
            ? "Property Enquiry"
            : service
                ? "Service Enquiry"
                : "General Enquiry";

    const initialMessage = [
        property ? `I am interested in: ${property}.` : "",
        service ? `I would like to know more about: ${service}.` : "",
        isVisit ? "I would like to request a site visit. Please contact me to discuss a suitable date." : "",
    ].filter(Boolean).join("\n");

    return (
        <main className="min-h-screen bg-[#101B29] text-[#F7F4EE]">
            <section className="border-b border-white/10 bg-[#14263D] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
                <div className="mx-auto max-w-[1440px]">
                    <p className="text-[10px] tracking-[0.25em] text-[#C6A36B]">
                        {isVisit ? "PLAN A VISIT" : "YOUR NEXT STEP"}
                    </p>
                    <h1 className="mt-5 max-w-3xl font-display text-4xl sm:text-5xl lg:text-6xl">
                        {isVisit ? "Request a " : "Let’s Start a "}
                        <span className="text-[#C6A36B]">
                            {isVisit ? "Site Visit." : "Conversation."}
                        </span>
                    </h1>
                    <p className="mt-5 max-w-xl text-sm leading-7 text-[#B6C1CB]">
                        Share your details and requirements. This demonstration form saves
                        your submission in your current browser.
                    </p>
                </div>
            </section>

            <section className="mx-auto grid max-w-[1440px] gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:px-12 lg:py-20">
                <aside>
                    <p className="text-[10px] tracking-[0.2em] text-[#C6A36B]">ENQUIRY DETAILS</p>
                    <h2 className="mt-3 font-display text-3xl">
                        Tell Us What You Have in Mind.
                    </h2>
                    <p className="mt-4 text-sm leading-7 text-[#9BA7B3]">
                        Whether you are exploring a property, discussing a service or
                        planning a visit, share a few details to get the conversation started.
                    </p>

                    <div className="mt-8 space-y-3">
                        <div className="flex gap-4 border border-[#344252] bg-[#14263D] p-5">
                            <Building2 className="shrink-0 text-[#C6A36B]" size={21} />
                            <div>
                                <p className="text-sm font-medium">Property Enquiry</p>
                                <p className="mt-1 text-xs leading-5 text-[#9BA7B3]">
                                    Tell us which property or type of space interests you.
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-4 border border-[#344252] bg-[#14263D] p-5">
                            <CalendarDays className="shrink-0 text-[#C6A36B]" size={21} />
                            <div>
                                <p className="text-sm font-medium">Site Visit Request</p>
                                <p className="mt-1 text-xs leading-5 text-[#9BA7B3]">
                                    Share your interest in arranging a property visit.
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-4 border border-[#344252] bg-[#14263D] p-5">
                            <CheckCircle2 className="shrink-0 text-[#C6A36B]" size={21} />
                            <div>
                                <p className="text-sm font-medium">Browser Demo</p>
                                <p className="mt-1 text-xs leading-5 text-[#9BA7B3]">
                                    Your submission is saved locally and is not sent to a live team.
                                </p>
                            </div>
                        </div>
                    </div>
                </aside>

                <div className="border border-[#344252] bg-[#14263D] p-6 sm:p-9">
                    <p className="text-[10px] tracking-[0.2em] text-[#C6A36B]">YOUR INFORMATION</p>
                    <h2 className="mt-3 font-display text-3xl">
                        {isVisit ? "Site Visit Request" : "Make an Enquiry"}
                    </h2>

                    <Formik
                        enableReinitialize
                        initialValues={{
                            name: "",
                            email: "",
                            phone: "",
                            subject: initialSubject,
                            message: initialMessage,
                        }}
                        validationSchema={schema}
                        onSubmit={async (values, helpers) => {
                            try {
                                saveLead({
                                    ...values,
                                    kind: isVisit ? "site-visit" : "enquiry",
                                });
                                toast.success("Your request has been saved in this demo.");
                                helpers.resetForm({
                                    values: {
                                        name: "",
                                        email: "",
                                        phone: "",
                                        subject: initialSubject,
                                        message: initialMessage,
                                    },
                                });
                            } catch {
                                toast.error("Unable to save your request. Please try again.");
                            } finally {
                                helpers.setSubmitting(false);
                            }
                        }}
                    >
                        {({ isSubmitting }) => (
                            <Form className="mt-7 space-y-5">
                                <div className="grid gap-5 sm:grid-cols-2">
                                    <div>
                                        <label className="text-xs text-[#D4DCE3]">Full Name *</label>
                                        <Field name="name" placeholder="Your full name" className={inputClass} />
                                        <ErrorMessage name="name" component="p" className="mt-1 text-xs text-red-300" />
                                    </div>
                                    <div>
                                        <label className="text-xs text-[#D4DCE3]">Email Address *</label>
                                        <Field name="email" type="email" placeholder="you@example.com" className={inputClass} />
                                        <ErrorMessage name="email" component="p" className="mt-1 text-xs text-red-300" />
                                    </div>
                                </div>

                                <div className="grid gap-5 sm:grid-cols-2">
                                    <div>
                                        <label className="text-xs text-[#D4DCE3]">Phone Number *</label>
                                        <Field name="phone" placeholder="+254..." className={inputClass} />
                                        <ErrorMessage name="phone" component="p" className="mt-1 text-xs text-red-300" />
                                    </div>
                                    <div>
                                        <label className="text-xs text-[#D4DCE3]">Enquiry Type *</label>
                                        <Field as="select" name="subject" className={inputClass}>
                                            <option value="General Enquiry" className="bg-[#14263D]">General Enquiry</option>
                                            <option value="Property Enquiry" className="bg-[#14263D]">Property Enquiry</option>
                                            <option value="Site Visit Request" className="bg-[#14263D]">Site Visit Request</option>
                                            <option value="Service Enquiry" className="bg-[#14263D]">Service Enquiry</option>
                                            <option value="Investment Enquiry" className="bg-[#14263D]">Investment Enquiry</option>
                                        </Field>
                                        <ErrorMessage name="subject" component="p" className="mt-1 text-xs text-red-300" />
                                    </div>
                                </div>

                                <div>
                                    <label className="text-xs text-[#D4DCE3]">Your Requirements *</label>
                                    <Field
                                        as="textarea"
                                        name="message"
                                        rows={6}
                                        placeholder="Tell us about your property requirements..."
                                        className={`${inputClass} resize-y`}
                                    />
                                    <ErrorMessage name="message" component="p" className="mt-1 text-xs text-red-300" />
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="flex w-full items-center justify-center gap-3 bg-[#C6A36B] px-6 py-4 text-xs font-semibold text-[#14263D] transition hover:bg-[#D8B982] disabled:opacity-60"
                                >
                                    {isSubmitting ? <LoaderCircle size={17} className="animate-spin" /> : <ArrowUpRight size={17} />}
                                    {isSubmitting ? "Submitting..." : "Submit Request"}
                                </button>
                            </Form>
                        )}
                    </Formik>
                </div>
            </section>
        </main>
    );
}

export default function EnquirePage() {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-[60vh] items-center justify-center bg-[#101B29] text-sm text-[#C6A36B]">
                    Loading enquiry form...
                </div>
            }
        >
            <EnquiryForm />
        </Suspense>
    );
}
