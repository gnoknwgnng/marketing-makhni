import { useEffect } from "react";

export default function ThemeRouteSync() {
    useEffect(() => {
        document.documentElement.setAttribute("data-bs-theme", "dark");
    }, []);

    return null;
}

