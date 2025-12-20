import React, { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ShopEditPage from "./pages/ShopEditPage";
import ShopListPage from "./pages/ShopListPage";
import ShopPage from "./pages/ShopPage";
import TeaEditPage from "./pages/TeaEditPage";
import type { User } from "./types";
import { getStoredAuth, storeAuth } from "./auth";

const THEME_STORAGE_KEY = "tea-shops-theme";

type Theme = "light" | "dark";

type AuthState = {
    user: User | null;
    accessToken: string | null;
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
    const [theme, setTheme] = useState<Theme>(getInitialTheme);
    const [auth, setAuth] = useState<AuthState>(getStoredAuth);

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

    const handleAuthChange = (nextUser: User, nextToken: string) => {
        storeAuth(nextUser, nextToken);
        setAuth({ user: nextUser, accessToken: nextToken });
    };

    const isAuthenticated = Boolean(auth.accessToken);

    return (
        <div className="app">
            <div className="container">
                <Header
                    title="Tea Shop"
                    theme={theme}
                    onToggleTheme={handleToggleTheme}
                />

                <main>
                    <Routes>
                        <Route
                            path="/login"
                            element={
                                isAuthenticated ? (
                                    <Navigate to="/" replace />
                                ) : (
                                    <LoginPage onAuth={handleAuthChange} />
                                )
                            }
                        />
                        <Route
                            path="/register"
                            element={
                                isAuthenticated ? (
                                    <Navigate to="/" replace />
                                ) : (
                                    <RegisterPage />
                                )
                            }
                        />
                        <Route
                            path="/"
                            element={
                                isAuthenticated ? (
                                    <ShopListPage />
                                ) : (
                                    <Navigate to="/login" replace />
                                )
                            }
                        />
                        <Route
                            path="/shops/:shopId"
                            element={
                                isAuthenticated ? (
                                    <ShopPage />
                                ) : (
                                    <Navigate to="/login" replace />
                                )
                            }
                        />
                        <Route
                            path="/shops/edit/:shopId"
                            element={
                                isAuthenticated ? (
                                    <ShopEditPage
                                        navigateBack={() => window.history.back()}
                                    />
                                ) : (
                                    <Navigate to="/login" replace />
                                )
                            }
                        />
                        <Route
                            path="/tea/edit/:teaId"
                            element={
                                isAuthenticated ? (
                                    <TeaEditPage />
                                ) : (
                                    <Navigate to="/login" replace />
                                )
                            }
                        />
                        <Route
                            path="*"
                            element={<Navigate to={isAuthenticated ? "/" : "/login"} replace />}
                        />
                    </Routes>
                </main>
            </div>
        </div>
    );
};

export default App;
