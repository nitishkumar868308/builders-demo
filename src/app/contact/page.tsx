
"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { MapPin, Mail, Phone, ArrowUpRight, LoaderCircle, MessageCircle } from "lucide-react";
import toast from "react-hot-toast";
import { saveLead } from "@/lib/save-lead";

const schema = Yup.object({
    name: Yup.string().trim().min(2, "Please enter your name").required("Name is required"),
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    phone: Yup.string().trim().min(7, "Enter a valid phone number").required("Phone is required"),
    subject: Yup.string().trim().required("Please enter a subject"),
    message: Yup.string().trim().min(10, "Please provide a little more detail").required("Message is required"),
});

const fieldClass =
    "mt-2 w-full border border-[#344252] bg-[#101B29] px-4 py-3.5 text-sm text-[#F7F4EE] outline-none transition placeholder:text-[#718091] focus:border-[#C6A36B]";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-[#101B29] text-[#F7F4EE]">
            <section className="border-b border-white/10 bg-[#14263D] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
                <div className="mx-auto max-w-[1440px]">
                    <p className="text-[10px] tracking-[0.25em] text-[#C6A36B]">GET IN TOUCH</p>
                    <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl">
                        Start a <span className="text-[#C6A36B]">Conversation.</span>
                    </h1>
                    <p className="mt-6 max-w-xl text-sm leading-7 text-[#B6C1CB]">
                        Tell us what you are looking for. Send a message using the form below
                        and keep your property conversation moving.
                    </p>
                </div>
            </section>

            <section className="mx-auto grid max-w-[1440px] gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:px-12 lg:py-20">
                <div>
                    <p className="text-[10px] tracking-[0.2em] text-[#C6A36B]">CONTACT INFORMATION</p>
                    <h2 className="mt-3 font-display text-3xl">We&apos;re Here to Listen.</h2>
                    <p className="mt-4 text-sm leading-7 text-[#9BA7B3]">
                        Builders Consulting Group website concept, with Nairobi, Kenya as the
                        business location context. Verified contact details can be added
                        before the website goes live.
                    </p>

                    <div className="mt-9 space-y-4">
                        <div className="flex gap-4 border border-[#344252] bg-[#14263D] p-5">
                            <MapPin className="mt-1 shrink-0 text-[#C6A36B]" size={20} />
                            <div>
                                <p className="text-sm font-medium">Location</p>
                                <p className="mt-1 text-xs text-[#9BA7B3]">Nairobi, Kenya</p>
                            </div>
                        </div>

                        <div className="flex gap-4 border border-[#344252] bg-[#14263D] p-5">
                            <Mail className="mt-1 shrink-0 text-[#C6A36B]" size={20} />
                            <div>
                                <p className="text-sm font-medium">Email</p>
                                <p className="mt-1 text-xs text-[#9BA7B3]">Official email address to be confirmed</p>
                            </div>
                        </div>

                        <div className="flex gap-4 border border-[#344252] bg-[#14263D] p-5">
                            <Phone className="mt-1 shrink-0 text-[#C6A36B]" size={20} />
                            <div>
                                <p className="text-sm font-medium">Phone</p>
                                <p className="mt-1 text-xs text-[#9BA7B3]">Official phone number to be confirmed</p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 flex items-start gap-3 border border-[#C6A36B]/20 bg-[#C6A36B]/5 p-4 text-xs leading-6 text-[#B6C1CB]">
                        <MessageCircle size={17} className="mt-0.5 shrink-0 text-[#C6A36B]" />
                        Contact details above are placeholders where indicated. No unverified
                        email address or phone number is being published.
                    </div>
                </div>

                <div className="border border-[#344252] bg-[#14263D] p-6 sm:p-9">
                    <p className="text-[10px] tracking-[0.2em] text-[#C6A36B]">SEND A MESSAGE</p>
                    <h2 className="mt-3 font-display text-3xl">How Can We Help?</h2>

                    <Formik
                        initialValues={{ name: "", email: "", phone: "", subject: "", message: "" }}
                        validationSchema={schema}
                        onSubmit={async (values, helpers) => {
                            try {
                                saveLead({ ...values, kind: "contact" });
                                toast.success("Your message has been saved in this demo.");
                                helpers.resetForm();
                            } catch {
                                toast.error("Unable to save your message. Please try again.");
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
                                        <Field name="name" placeholder="Your full name" className={fieldClass} />
                                        <ErrorMessage name="name" component="p" className="mt-1 text-xs text-red-300" />
                                    </div>
                                    <div>
                                        <label className="text-xs text-[#D4DCE3]">Email Address *</label>
                                        <Field name="email" type="email" placeholder="you@example.com" className={fieldClass} />
                                        <ErrorMessage name="email" component="p" className="mt-1 text-xs text-red-300" />
                                    </div>
                                </div>

                                <div className="grid gap-5 sm:grid-cols-2">
                                    <div>
                                        <label className="text-xs text-[#D4DCE3]">Phone Number *</label>
                                        <Field name="phone" placeholder="+254..." className={fieldClass} />
                                        <ErrorMessage name="phone" component="p" className="mt-1 text-xs text-red-300" />
                                    </div>
                                    <div>
                                        <label className="text-xs text-[#D4DCE3]">Subject *</label>
                                        <Field name="subject" placeholder="How can we help?" className={fieldClass} />
                                        <ErrorMessage name="subject" component="p" className="mt-1 text-xs text-red-300" />
                                    </div>
                                </div>

                                <div>
                                    <label className="text-xs text-[#D4DCE3]">Your Message *</label>
                                    <Field
                                        as="textarea"
                                        name="message"
                                        rows={5}
                                        placeholder="Tell us a little about your requirements..."
                                        className={`${fieldClass} resize-y`}
                                    />
                                    <ErrorMessage name="message" component="p" className="mt-1 text-xs text-red-300" />
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="flex w-full items-center justify-center gap-3 bg-[#C6A36B] px-6 py-4 text-xs font-semibold text-[#14263D] transition hover:bg-[#D8B982] disabled:opacity-60"
                                >
                                    {isSubmitting ? <LoaderCircle size={17} className="animate-spin" /> : <ArrowUpRight size={17} />}
                                    {isSubmitting ? "Sending..." : "Send Message"}
                                </button>

                                <p className="text-center text-[10px] leading-5 text-[#82909E]">
                                    Demo mode: your submission is stored in this browser only.
                                </p>
                            </Form>
                        )}
                    </Formik>
                </div>
            </section>
        </main>
    );
}
