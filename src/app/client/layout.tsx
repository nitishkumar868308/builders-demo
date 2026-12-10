
"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import PortalShell from "@/components/portal-shell";
import { PortalThemeProvider } from "@/components/portal-theme-provider";

export default function ClientLayout({
    children,
}: {
    children: ReactNode;
}) {
    const pathname = usePathname();
    const isLoginPage = pathname === "/client/login";

    return (
        <PortalThemeProvider>
            {isLoginPage ? children : <PortalShell>{children}</PortalShell>}
        </PortalThemeProvider>
    );
}
