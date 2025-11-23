import React, { useEffect, useState } from "react";
import ShopForm from "./components/ShopForm";
import ShopList from "./components/ShopList";
import Header from "./components/Header";
import type { Shop } from "./types";

const STORAGE_KEY = "tea-shops";
const THEME_STORAGE_KEY = "tea-shops-theme";

type Theme = "light" | "dark";

const getInitialShops = (): Shop[] => {
    if (typeof window === "undefined") {
        return [];
    }

    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) {
            return [];
        }

        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) {
            return [];
        }

        return parsed.filter((item: unknown): item is Shop => {
            if (typeof item !== "object" || item === null) {
                return false;
            }

            const candidate = item as {
                id?: unknown;
                name?: unknown;
                address?: unknown;
            };

            return (
                typeof candidate.id === "number" &&
                typeof candidate.name === "string" &&
                typeof candidate.address === "string"
            );
        });
    } catch {
        return [];
    }
};

const getInitialTheme = (): Theme => {
    if (typeof window === "undefined") {
        return "light";
    }

    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "light" || stored === "dark") {
        return stored;
    }

    if (
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
        return "dark";
    }

    return "light";
};

const App: React.FC = () => {
    const [shops, setShops] = useState<Shop[]>(getInitialShops);
    const [theme, setTheme] = useState<Theme>(getInitialTheme);

    useEffect(() => {
        if (typeof window === "undefined") {
            return;
        }

        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(shops));
        } catch {
            //
        }
    }, [shops]);

    useEffect(() => {
        if (typeof window === "undefined") {
            return;
        }

        try {
            window.localStorage.setItem(THEME_STORAGE_KEY, theme);
        } catch {
            //
        }
    }, [theme]);

    useEffect(() => {
        if (typeof document === "undefined") {
            return;
        }

        const body = document.body;
        body.classList.remove("theme-light", "theme-dark");

        if (theme === "light") {
            body.classList.add("theme-light");
        } else {
            body.classList.add("theme-dark");
        }
    }, [theme]);

    const handleCreateShop = (payload: { name: string; address: string }) => {
        const newShop: Shop = {
            id: Date.now(),
            name: payload.name,
            address: payload.address
        };

        setShops((previousShops) => [...previousShops, newShop]);
    };

    const handleToggleTheme = () => {
        setTheme((currentTheme) => (currentTheme === "light" ? "dark" : "light"));
    };

    const handleClearShops = () => {
        setShops([]);
    };

    const handleDeleteShop = (id: number) => {
        setShops((previousShops) =>
            previousShops.filter((shop) => shop.id !== id)
        );
    };

    const handleUpdateShop = (
        id: number,
        payload: { name: string; address: string }
    ) => {
        setShops((previousShops) =>
            previousShops.map((shop) =>
                shop.id === id
                    ? {
                        ...shop,
                        name: payload.name,
                        address: payload.address
                    }
                    : shop
            )
        );
    };

    return (
        <div className="app">
            <div className="container">
                <Header
                    title="Магазины чая"
                    subtitle="Добавляйте точки продаж чая и храните их список прямо в браузере."
                    theme={theme}
                    onToggleTheme={handleToggleTheme}
                />

                <main>
                    <ShopForm onCreate={handleCreateShop} />
                    <ShopList
                        shops={shops}
                        onClear={handleClearShops}
                        onDelete={handleDeleteShop}
                        onUpdate={handleUpdateShop}
                    />
                </main>
            </div>
        </div>
    );
};

export default App;
