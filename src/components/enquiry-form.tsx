
"use client";

import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";

import { saveLead } from "@/lib/storage";

const validationSchema = Yup.object({
    name: Yup.string()
        .min(2, "Enter your full name")
        .required("Name is required"),

    email: Yup.string()
        .email("Enter a valid email")
        .required("Email is required"),

    phone: Yup.string()
        .matches(
            /^\+?254[0-9]{9}$/,
            "Use Kenya format, e.g. +254712345678"
        )
        .required("Phone is required"),

    kind: Yup.string().required("Choose enquiry type"),

    subject: Yup.string().required("Subject is required"),

    message: Yup.string()
        .min(10, "Please add more details")
        .required("Message is required"),
});

export default function EnquiryForm({
    defaultKind = "General Enquiry",
    defaultSubject = "",
}: {
    defaultKind?: string;
    defaultSubject?: string;
}) {
    const [busy, setBusy] = useState(false);

    return (
        <Formik
            initialValues={{
                name: "",
                email: "",
                phone: "",
                kind: defaultKind,
                subject: defaultSubject,
                message: "",
            }}
            validationSchema={validationSchema}
            onSubmit={(values, { resetForm }) => {
                setBusy(true);

                try {
                    saveLead(values);

                    toast.success("Your demo enquiry has been saved.");

                    resetForm({
                        values: {
                            ...values,
                            name: "",
                            email: "",
                            phone: "",
                            message: "",
                        },
                    });
                } catch {
                    toast.error("Unable to save enquiry.");
                } finally {
                    setBusy(false);
                }
            }}
        >
            <Form className="form-grid">
                <label>
                    Full Name
                    <Field name="name" placeholder="Your full name" />
                    <ErrorMessage
                        name="name"
                        component="small"
                        className="field-error"
                    />
                </label>

                <label>
                    Email Address
                    <Field
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                    />
                    <ErrorMessage
                        name="email"
                        component="small"
                        className="field-error"
                    />
                </label>

                <label>
                    Phone Number
                    <Field name="phone" placeholder="+254712345678" />
                    <ErrorMessage
                        name="phone"
                        component="small"
                        className="field-error"
                    />
                </label>

                <label>
                    Enquiry Type
                    <Field as="select" name="kind">
                        <option>General Enquiry</option>
                        <option>Project Enquiry</option>
                        <option>Property Enquiry</option>
                        <option>Consultation Request</option>
                        <option>Site Visit Request</option>
                    </Field>
                </label>

                <label className="full-field">
                    Subject
                    <Field name="subject" placeholder="How can we help?" />
                    <ErrorMessage
                        name="subject"
                        component="small"
                        className="field-error"
                    />
                </label>

                <label className="full-field">
                    Message
                    <Field
                        as="textarea"
                        name="message"
                        rows={5}
                        placeholder="Tell us what you would like to know..."
                    />
                    <ErrorMessage
                        name="message"
                        component="small"
                        className="field-error"
                    />
                </label>

                <p className="form-note full-field">
                    Demo only. Submissions are saved in this browser.
                    Do not enter sensitive personal information.
                </p>

                <button
                    className="button full-field"
                    type="submit"
                    disabled={busy}
                >
                    {busy ? "Submitting..." : "Submit Enquiry"} ↗
                </button>
            </Form>
        </Formik>
    );
}
