
"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

type Theme = "dark" | "light";

interface ThemeContextType {
    theme: Theme;
    toggle: () => void;
    toggleTheme: () => void;
    setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setThemeState] = useState<Theme>("dark");
    const [mounted, setMounted] = useState(false);

    // Load saved theme
    useEffect(() => {
        const savedTheme = localStorage.getItem("Builders-theme");

        const initialTheme: Theme =
            savedTheme === "light" || savedTheme === "dark"
                ? savedTheme
                : "dark";

        setThemeState(initialTheme);
        setMounted(true);
    }, []);

    // Apply theme to the entire document
    useEffect(() => {
        if (!mounted) return;

        const root = document.documentElement;

        root.dataset.theme = theme;
        root.classList.toggle("dark", theme === "dark");
        root.classList.toggle("light", theme === "light");
        root.style.colorScheme = theme;

        localStorage.setItem("Builders-theme", theme);
    }, [theme, mounted]);

    const toggle = () => {
        setThemeState((current) =>
            current === "dark" ? "light" : "dark"
        );
    };

    const setTheme = (newTheme: Theme) => {
        setThemeState(newTheme);
    };

    return (
        <ThemeContext.Provider
            value={{
                theme,
                toggle,
                toggleTheme: toggle,
                setTheme,
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error("useTheme must be used inside ThemeProvider");
    }

    return context;
}
