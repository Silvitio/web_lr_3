import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import ShopListPage from "./pages/ShopListPage";
import ShopPage from "./pages/ShopPage";
import ShopEditPage from "./pages/ShopEditPage";
import TeaEditPage from "./pages/TeaEditPage";
import type { Shop, TeaItem, TeaSort } from "./types";
import { teaSortOptions } from "./types";

const STORAGE_KEY = "tea-shops";
const TEA_STORAGE_KEY = "tea-items";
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

const getInitialTeaItems = (): TeaItem[] => {
    if (typeof window === "undefined") {
        return [];
    }

    try {
        const raw = window.localStorage.getItem(TEA_STORAGE_KEY);
        if (!raw) {
            return [];
        }

        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) {
            return [];
        }

        return parsed.filter((item: unknown): item is TeaItem => {
            if (typeof item !== "object" || item === null) {
                return false;
            }

            const candidate = item as {
                id?: unknown;
                shopId?: unknown;
                name?: unknown;
                description?: unknown;
                sort?: unknown;
                price?: unknown;
            };

            return (
                typeof candidate.id === "number" &&
                typeof candidate.shopId === "number" &&
                typeof candidate.name === "string" &&
                typeof candidate.description === "string" &&
                typeof candidate.sort === "string" &&
                teaSortOptions.includes(candidate.sort as TeaSort) &&
                typeof candidate.price === "number" &&
                Number.isFinite(candidate.price)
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
    const [teaItems, setTeaItems] = useState<TeaItem[]>(getInitialTeaItems);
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
            window.localStorage.setItem(TEA_STORAGE_KEY, JSON.stringify(teaItems));
        } catch {
            //
        }
    }, [teaItems]);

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

    const handleToggleTheme = () => {
        setTheme((currentTheme) =>
            currentTheme === "light" ? "dark" : "light"
        );
    };

    return (
        <div className="app">
            <div className="container">
                <Header
                    title="Магазины чая"
                    theme={theme}
                    onToggleTheme={handleToggleTheme}
                />

                <main>
                    <Routes>
                        <Route
                            path="/"
                            element={
                                <ShopListPage
                                    shops={shops}
                                    setShops={setShops}
                                    setTeaItems={setTeaItems}
                                />
                            }
                        />
                        <Route
                            path="/shops/:shopId"
                            element={
                                <ShopPage
                                    shops={shops}
                                    teaItems={teaItems}
                                    setTeaItems={setTeaItems}
                                />
                            }
                        />
                        <Route
                            path="/shops/edit/:shopId"
                            element={
                                <ShopEditPage
                                    shops={shops}
                                    setShops={setShops}
                                    navigateBack={() => window.history.back()}
                                />
                            }
                        />
                        <Route
                            path="/tea/edit/:teaId"
                            element={
                                <TeaEditPage
                                    teaItems={teaItems}
                                    setTeaItems={setTeaItems}
                                />
                            }
                        />
                    </Routes>
                </main>
            </div>
        </div>
    );
};

export default App;
