
"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

export type AdminAccent =
    | "champagne"
    | "forest"
    | "blue"
    | "copper"
    | "violet";

export const adminAccents: Record<
    AdminAccent,
    { label: string; value: string }
> = {
    champagne: { label: "Champagne Gold", value: "#C6A36B" },
    forest: { label: "Forest Green", value: "#4E9A78" },
    blue: { label: "Royal Blue", value: "#6D9FE8" },
    copper: { label: "Copper", value: "#C87955" },
    violet: { label: "Violet", value: "#A78BFA" },
};

type AdminThemeContextType = {
    accent: AdminAccent;
    setAccent: (accent: AdminAccent) => void;
};

const AdminThemeContext = createContext<AdminThemeContextType | null>(null);

export function AdminThemeProvider({ children }: { children: ReactNode }) {
    const [accent, setAccentState] = useState<AdminAccent>("champagne");
    const [ready, setReady] = useState(false);

    useEffect(() => {
        try {
            const stored = localStorage.getItem("Builders-admin-accent") as AdminAccent | null;

            if (stored && stored in adminAccents) {
                setAccentState(stored);
            }
        } catch {
            // Keep the default accent if localStorage is unavailable.
        }

        setReady(true);
    }, []);

    useEffect(() => {
        if (!ready) return;

        document.documentElement.style.setProperty(
            "--admin-accent",
            adminAccents[accent].value
        );

        localStorage.setItem("Builders-admin-accent", accent);
    }, [accent, ready]);

    const setAccent = (value: AdminAccent) => {
        setAccentState(value);
    };

    return (
        <AdminThemeContext.Provider value={{ accent, setAccent }}>
            {children}
        </AdminThemeContext.Provider>
    );
}

export function useAdminTheme() {
    const context = useContext(AdminThemeContext);

    if (!context) {
        throw new Error(
            "useAdminTheme must be used inside AdminThemeProvider"
        );
    }

    return context;
}
