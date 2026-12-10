
"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

export const portalAccents = {
    champagne: {
        label: "Champagne Gold",
        value: "#C6A36B",
    },
    emerald: {
        label: "Forest Emerald",
        value: "#4C9878",
    },
    blue: {
        label: "Royal Blue",
        value: "#648FC7",
    },
    terracotta: {
        label: "Terracotta",
        value: "#C4775D",
    },
};

export type PortalAccent = keyof typeof portalAccents;

type ThemeContextType = {
    accent: PortalAccent;
    setAccent: (accent: PortalAccent) => void;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

export function PortalThemeProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [accent, setAccentState] = useState<PortalAccent>("champagne");

    useEffect(() => {
        const saved = localStorage.getItem("Builders-client-accent") as PortalAccent | null;

        if (saved && saved in portalAccents) {
            setAccentState(saved);
        }
    }, []);

    useEffect(() => {
        document.documentElement.style.setProperty(
            "--portal-accent",
            portalAccents[accent].value
        );

        localStorage.setItem("Builders-client-accent", accent);
    }, [accent]);

    const setAccent = (value: PortalAccent) => {
        setAccentState(value);
    };

    return (
        <ThemeContext.Provider value={{ accent, setAccent }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function usePortalTheme() {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error(
            "usePortalTheme must be used inside PortalThemeProvider"
        );
    }

    return context;
}
