
"use client";

import { Suspense, type ReactNode } from "react";
import { usePathname } from "next/navigation";

import AdminShell from "@/components/admin-shell";
import { AdminThemeProvider } from "@/components/admin-theme-provider";

function AdminLayoutContent({
    children,
}: {
    children: ReactNode;
}) {
    const pathname = usePathname();
    const isLoginPage = pathname === "/admin/login";

    return (
        <AdminThemeProvider>
            {isLoginPage ? (
                children
            ) : (
                <AdminShell>{children}</AdminShell>
            )}
        </AdminThemeProvider>
    );
}

export default function AdminLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen bg-[#10141a]" />
            }
        >
            <AdminLayoutContent>
                {children}
            </AdminLayoutContent>
        </Suspense>
    );
}
