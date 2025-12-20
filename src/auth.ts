import type { User } from "./types";

const AUTH_USER_KEY = "tea-shop-user";
const AUTH_TOKEN_KEY = "tea-shop-token";

export type AuthState = {
    user: User | null;
    accessToken: string | null;
};

const isValidUser = (value: unknown): value is User => {
    if (typeof value !== "object" || value === null) {
        return false;
    }

    const candidate = value as User;

    return (
        typeof candidate.id === "number" &&
        Number.isFinite(candidate.id) &&
        typeof candidate.login === "string" &&
        typeof candidate.email === "string"
    );
};

export const getStoredAuth = (): AuthState => {
    if (typeof window === "undefined") {
        return { user: null, accessToken: null };
    }

    try {
        const rawUser = window.localStorage.getItem(AUTH_USER_KEY);
        const rawToken = window.localStorage.getItem(AUTH_TOKEN_KEY);
        const parsedUser = rawUser ? JSON.parse(rawUser) : null;

        return {
            user: isValidUser(parsedUser) ? parsedUser : null,
            accessToken: typeof rawToken === "string" && rawToken ? rawToken : null
        };
    } catch {
        return { user: null, accessToken: null };
    }
};

export const storeAuth = (user: User, accessToken: string) => {
    if (typeof window === "undefined") {
        return;
    }

    window.localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
    window.localStorage.setItem(AUTH_TOKEN_KEY, accessToken);
};

export const clearAuth = () => {
    if (typeof window === "undefined") {
        return;
    }

    window.localStorage.removeItem(AUTH_USER_KEY);
    window.localStorage.removeItem(AUTH_TOKEN_KEY);
};

export const getAccessToken = () => {
    if (typeof window === "undefined") {
        return null;
    }

    const token = window.localStorage.getItem(AUTH_TOKEN_KEY);
    return token && typeof token === "string" ? token : null;
};
