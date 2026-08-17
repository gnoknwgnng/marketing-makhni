import { useState, useEffect } from "react";

type Theme = "dark";

export const useTheme = () => {
    const [theme] = useState<Theme>("dark");
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        document.documentElement.setAttribute("data-bs-theme", "dark");
        try {
            localStorage.setItem("theme", "dark");
        } catch {
            /* ignore */
        }
        setIsMounted(true);
    }, []);

    return {
        theme,
        isMounted,
        toggleTheme: () => {},
        setThemeMode: () => {},
        isDark: true,
        isLight: false,
    };
};

