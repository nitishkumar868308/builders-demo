
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import {
    X,
    ArrowRight,
    Eye,
    EyeOff,
    Mail,
    LockKeyhole,
    UserRound,
    Phone,
    ShieldCheck,
} from "lucide-react";
import toast from "react-hot-toast";

interface LoginModalProps {
    isOpen: boolean;
    onClose: () => void;
}

type AuthMode = "signin" | "register";

const signInSchema = Yup.object({
    email: Yup.string()
        .trim()
        .required("Email or phone number is required"),
    password: Yup.string()
        .required("Password is required"),
});

const registerSchema = Yup.object({
    name: Yup.string()
        .trim()
        .min(2, "Name must contain at least 2 characters")
        .required("Full name is required"),
    email: Yup.string()
        .email("Enter a valid email address")
        .required("Email address is required"),
    phone: Yup.string()
        .matches(/^\+?[0-9\s-]{7,15}$/, "Enter a valid phone number")
        .required("Phone number is required"),
    password: Yup.string()
        .min(8, "Password must contain at least 8 characters")
        .required("Password is required"),
    confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords do not match")
        .required("Please confirm your password"),
});

const inputClass =
    "w-full bg-transparent py-3.5 text-sm text-[#F7F4EE] outline-none placeholder:text-[#718091]";

export default function LoginModal({
    isOpen,
    onClose,
}: LoginModalProps) {
    const [mode, setMode] = useState<AuthMode>("signin");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    useEffect(() => {
        if (!isOpen) return;

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleEscape);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleEscape);
        };
    }, [isOpen, onClose]);

    useEffect(() => {
        setShowPassword(false);
        setShowConfirmPassword(false);
    }, [mode]);

    const handleSignIn = () => {
        toast("Authentication is not connected yet. This is a demo form.");
    };

    const handleRegister = () => {
        toast("Account registration will be available after authentication setup.");
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/75 px-3 py-6 backdrop-blur-md sm:px-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) onClose();
                    }}
                >
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="auth-modal-title"
                        className="relative my-auto w-full max-w-[490px] overflow-hidden border border-[#C6A36B]/25 bg-[#14263D] shadow-2xl shadow-black/40"
                        initial={{ opacity: 0, y: 35, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.98 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                    >
                        <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#C6A36B]/10 blur-3xl" />

                        <div className="relative">
                            <div className="flex items-center justify-between border-b border-white/10 px-5 py-5 sm:px-8">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 items-center justify-center border border-[#C6A36B] font-display text-2xl text-[#C6A36B]">
                                        A
                                    </div>

                                    <div>
                                        <p className="font-display text-lg tracking-[0.2em] text-[#F7F4EE]">
                                            Builders
                                        </p>
                                        <p className="mt-0.5 text-[9px] tracking-[0.25em] text-[#C6A36B]">
                                            CONSULTING GROUP
                                        </p>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={onClose}
                                    aria-label="Close login window"
                                    className="flex h-10 w-10 items-center justify-center border border-white/10 text-[#AAB5C0] transition hover:border-[#C6A36B] hover:text-[#C6A36B]"
                                >
                                    <X size={19} />
                                </button>
                            </div>

                            <div className="px-5 pb-7 pt-7 sm:px-9 sm:pb-9 sm:pt-9">
                                <div className="mb-7 text-center">
                                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#C6A36B]/30 bg-[#C6A36B]/10 text-[#C6A36B]">
                                        <ShieldCheck size={23} />
                                    </div>

                                    <p className="text-[10px] font-semibold tracking-[0.25em] text-[#C6A36B]">
                                        YOUR SPACE, YOUR ACCOUNT
                                    </p>

                                    <h2
                                        id="auth-modal-title"
                                        className="mt-3 font-display text-3xl text-[#F7F4EE] sm:text-4xl"
                                    >
                                        {mode === "signin" ? "Welcome Back" : "Create Your Account"}
                                    </h2>

                                    <p className="mx-auto mt-3 max-w-sm text-xs leading-6 text-[#AAB5C0]">
                                        {mode === "signin"
                                            ? "Sign in to continue your property journey with Builders."
                                            : "Create an account to stay connected with your property enquiries."}
                                    </p>
                                </div>

                                <div className="mb-7 grid grid-cols-2 border border-[#344252] bg-[#101B29] p-1">
                                    <button
                                        type="button"
                                        onClick={() => setMode("signin")}
                                        className={`py-3 text-xs font-semibold transition ${mode === "signin"
                                                ? "bg-[#C6A36B] text-[#14263D]"
                                                : "text-[#9BA7B3] hover:text-white"
                                            }`}
                                    >
                                        Sign In
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setMode("register")}
                                        className={`py-3 text-xs font-semibold transition ${mode === "register"
                                                ? "bg-[#C6A36B] text-[#14263D]"
                                                : "text-[#9BA7B3] hover:text-white"
                                            }`}
                                    >
                                        Create Account
                                    </button>
                                </div>

                                <AnimatePresence mode="wait">
                                    {mode === "signin" ? (
                                        <motion.div
                                            key="signin"
                                            initial={{ opacity: 0, x: 12 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -12 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <Formik
                                                initialValues={{ email: "", password: "" }}
                                                validationSchema={signInSchema}
                                                onSubmit={handleSignIn}
                                            >
                                                {({ errors, touched, isSubmitting }) => (
                                                    <Form className="space-y-5">
                                                        <div>
                                                            <label className="mb-2 block text-[10px] font-semibold tracking-wider text-[#C6A36B]">
                                                                EMAIL OR PHONE NUMBER
                                                            </label>

                                                            <div className="flex items-center border border-[#344252] bg-[#101B29] px-4 transition focus-within:border-[#C6A36B]">
                                                                <Mail size={17} className="shrink-0 text-[#82909E]" />
                                                                <Field
                                                                    name="email"
                                                                    placeholder="Enter email or phone number"
                                                                    className={inputClass + " pl-3"}
                                                                />
                                                            </div>

                                                            {touched.email && errors.email && (
                                                                <p className="mt-2 text-xs text-red-400">
                                                                    {errors.email}
                                                                </p>
                                                            )}
                                                        </div>

                                                        <div>
                                                            <label className="mb-2 block text-[10px] font-semibold tracking-wider text-[#C6A36B]">
                                                                PASSWORD
                                                            </label>

                                                            <div className="flex items-center border border-[#344252] bg-[#101B29] px-4 transition focus-within:border-[#C6A36B]">
                                                                <LockKeyhole size={17} className="shrink-0 text-[#82909E]" />
                                                                <Field
                                                                    name="password"
                                                                    type={showPassword ? "text" : "password"}
                                                                    placeholder="Enter your password"
                                                                    className={inputClass + " pl-3"}
                                                                />
                                                                <button
                                                                    type="button"
                                                                    onClick={() => setShowPassword((value) => !value)}
                                                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                                                    className="shrink-0 text-[#82909E] hover:text-[#C6A36B]"
                                                                >
                                                                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                                                                </button>
                                                            </div>

                                                            {touched.password && errors.password && (
                                                                <p className="mt-2 text-xs text-red-400">
                                                                    {errors.password}
                                                                </p>
                                                            )}
                                                        </div>

                                                        <div className="flex justify-end">
                                                            <button
                                                                type="button"
                                                                onClick={() => toast("Password recovery will be available after authentication setup.")}
                                                                className="text-xs text-[#C6A36B] transition hover:text-[#E0C28F]"
                                                            >
                                                                Forgot Password?
                                                            </button>
                                                        </div>

                                                        <button
                                                            type="submit"
                                                            disabled={isSubmitting}
                                                            className="group flex w-full items-center justify-center gap-3 bg-[#C6A36B] px-5 py-4 text-xs font-bold tracking-wider text-[#14263D] transition hover:bg-[#D8B982] disabled:opacity-60"
                                                        >
                                                            SIGN IN
                                                            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                                                        </button>
                                                    </Form>
                                                )}
                                            </Formik>
                                        </motion.div>
                                    ) : (
                                        <motion.div
                                            key="register"
                                            initial={{ opacity: 0, x: 12 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -12 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <Formik
                                                initialValues={{
                                                    name: "",
                                                    email: "",
                                                    phone: "",
                                                    password: "",
                                                    confirmPassword: "",
                                                }}
                                                validationSchema={registerSchema}
                                                onSubmit={handleRegister}
                                            >
                                                {({ errors, touched, isSubmitting }) => (
                                                    <Form className="space-y-4">
                                                        <div>
                                                            <label className="mb-2 block text-[10px] font-semibold tracking-wider text-[#C6A36B]">
                                                                FULL NAME
                                                            </label>
                                                            <div className="flex items-center border border-[#344252] bg-[#101B29] px-4 focus-within:border-[#C6A36B]">
                                                                <UserRound size={17} className="shrink-0 text-[#82909E]" />
                                                                <Field
                                                                    name="name"
                                                                    placeholder="Your full name"
                                                                    className={inputClass + " pl-3"}
                                                                />
                                                            </div>
                                                            {touched.name && errors.name && (
                                                                <p className="mt-1 text-xs text-red-400">{errors.name}</p>
                                                            )}
                                                        </div>

                                                        <div>
                                                            <label className="mb-2 block text-[10px] font-semibold tracking-wider text-[#C6A36B]">
                                                                EMAIL ADDRESS
                                                            </label>
                                                            <div className="flex items-center border border-[#344252] bg-[#101B29] px-4 focus-within:border-[#C6A36B]">
                                                                <Mail size={17} className="shrink-0 text-[#82909E]" />
                                                                <Field
                                                                    name="email"
                                                                    type="email"
                                                                    placeholder="name@example.com"
                                                                    className={inputClass + " pl-3"}
                                                                />
                                                            </div>
                                                            {touched.email && errors.email && (
                                                                <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                                                            )}
                                                        </div>

                                                        <div>
                                                            <label className="mb-2 block text-[10px] font-semibold tracking-wider text-[#C6A36B]">
                                                                PHONE NUMBER
                                                            </label>
                                                            <div className="flex items-center border border-[#344252] bg-[#101B29] px-4 focus-within:border-[#C6A36B]">
                                                                <Phone size={17} className="shrink-0 text-[#82909E]" />
                                                                <Field
                                                                    name="phone"
                                                                    type="tel"
                                                                    placeholder="+254 7XX XXX XXX"
                                                                    className={inputClass + " pl-3"}
                                                                />
                                                            </div>
                                                            {touched.phone && errors.phone && (
                                                                <p className="mt-1 text-xs text-red-400">{errors.phone}</p>
                                                            )}
                                                        </div>

                                                        <div className="grid gap-4 sm:grid-cols-2">
                                                            <div>
                                                                <label className="mb-2 block text-[10px] font-semibold tracking-wider text-[#C6A36B]">
                                                                    PASSWORD
                                                                </label>
                                                                <div className="flex items-center border border-[#344252] bg-[#101B29] px-3 focus-within:border-[#C6A36B]">
                                                                    <Field
                                                                        name="password"
                                                                        type={showPassword ? "text" : "password"}
                                                                        placeholder="Minimum 8 characters"
                                                                        className="w-full min-w-0 bg-transparent py-3.5 text-xs text-[#F7F4EE] outline-none placeholder:text-[#718091]"
                                                                    />
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => setShowPassword((value) => !value)}
                                                                        aria-label="Toggle password visibility"
                                                                        className="shrink-0 text-[#82909E] hover:text-[#C6A36B]"
                                                                    >
                                                                        {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                                                                    </button>
                                                                </div>
                                                                {touched.password && errors.password && (
                                                                    <p className="mt-1 text-xs text-red-400">{errors.password}</p>
                                                                )}
                                                            </div>

                                                            <div>
                                                                <label className="mb-2 block text-[10px] font-semibold tracking-wider text-[#C6A36B]">
                                                                    CONFIRM PASSWORD
                                                                </label>
                                                                <div className="flex items-center border border-[#344252] bg-[#101B29] px-3 focus-within:border-[#C6A36B]">
                                                                    <Field
                                                                        name="confirmPassword"
                                                                        type={showConfirmPassword ? "text" : "password"}
                                                                        placeholder="Repeat password"
                                                                        className="w-full min-w-0 bg-transparent py-3.5 text-xs text-[#F7F4EE] outline-none placeholder:text-[#718091]"
                                                                    />
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => setShowConfirmPassword((value) => !value)}
                                                                        aria-label="Toggle confirm password visibility"
                                                                        className="shrink-0 text-[#82909E] hover:text-[#C6A36B]"
                                                                    >
                                                                        {showConfirmPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                                                                    </button>
                                                                </div>
                                                                {touched.confirmPassword && errors.confirmPassword && (
                                                                    <p className="mt-1 text-xs text-red-400">{errors.confirmPassword}</p>
                                                                )}
                                                            </div>
                                                        </div>

                                                        <button
                                                            type="submit"
                                                            disabled={isSubmitting}
                                                            className="group mt-2 flex w-full items-center justify-center gap-3 bg-[#C6A36B] px-5 py-4 text-xs font-bold tracking-wider text-[#14263D] transition hover:bg-[#D8B982] disabled:opacity-60"
                                                        >
                                                            CREATE ACCOUNT
                                                            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                                                        </button>
                                                    </Form>
                                                )}
                                            </Formik>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                <div className="mt-7 border-t border-white/10 pt-5 text-center">
                                    <p className="text-[10px] leading-5 text-[#82909E]">
                                        By continuing, you acknowledge that this is a demonstration
                                        interface. Account authentication is not connected yet.
                                    </p>

                                    <p className="mt-4 text-xs text-[#AAB5C0]">
                                        {mode === "signin"
                                            ? "New to Builders?"
                                            : "Already have an account?"}{" "}
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setMode((current) =>
                                                    current === "signin" ? "register" : "signin"
                                                )
                                            }
                                            className="font-semibold text-[#C6A36B] hover:text-[#E0C28F]"
                                        >
                                            {mode === "signin" ? "Create an account" : "Sign in"}
                                        </button>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
