import type { Shop, TeaItem, TeaTypeOption, User } from "./types";
import { clearAuth, getAccessToken } from "./auth";

const API_BASE_URL = "";

type RequestOptions = RequestInit & {
    withAuth?: boolean;
    handleUnauthorized?: boolean;
};

const parseResponse = async <T>(response: Response): Promise<T> => {
    const contentType = response.headers.get("content-type") ?? "";
    if (contentType.includes("application/json")) {
        return (await response.json()) as T;
    }

    return (await response.text()) as T;
};

const apiRequest = async <T>(
    path: string,
    options: RequestOptions = {}
): Promise<T> => {
    const { withAuth = true, handleUnauthorized = true, ...fetchOptions } = options;
    const headers = new Headers(fetchOptions.headers);

    if (fetchOptions.body && !headers.has("Content-Type")) {
        headers.set("Content-Type", "application/json");
    }

    if (withAuth) {
        const token = getAccessToken();
        if (token) {
            headers.set("Authorization", `Bearer ${token}`);
        }
    }

    const response = await fetch(`${API_BASE_URL}${path}`, {
        ...fetchOptions,
        headers
    });

    if (response.status === 401 && handleUnauthorized) {
        clearAuth();
        if (typeof window !== "undefined") {
            window.location.assign("/login");
        }
    }

    if (!response.ok) {
        const errorBody = await parseResponse<string>(response).catch(() => "");
        throw new Error(errorBody || `Request failed: ${response.status}`);
    }

    if (response.status === 204) {
        return undefined as T;
    }

    return parseResponse<T>(response);
};

const normalizeItems = <T>(data: T[] | { items?: T[]; data?: T[] }): T[] => {
    if (Array.isArray(data)) {
        return data;
    }

    return data.items ?? data.data ?? [];
};

export const AuthApi = {
    login: async (payload: { login: string; password: string }) => {
        return apiRequest<User & { accessToken: string }>("/auth/login", {
            method: "POST",
            body: JSON.stringify(payload),
            withAuth: false,
            handleUnauthorized: false
        });
    },
    register: async (payload: { login: string; email: string; password: string }) => {
        return apiRequest<User>("/auth/register", {
            method: "POST",
            body: JSON.stringify(payload),
            withAuth: false,
            handleUnauthorized: false
        });
    },
    me: async () => {
        return apiRequest<User>("/me");
    }
};

const DEFAULT_SHOPS_PAGE_SIZE = 1000;

export const ShopApi = {
    getShops: async (page = 1, pageSize = DEFAULT_SHOPS_PAGE_SIZE) => {
        const data = await apiRequest<Shop[] | { items?: Shop[] }>(
            `/shops?page=${page}&pageSize=${pageSize}`
        );
        return normalizeItems(data);
    },
    getShop: async (id: number) => {
        return apiRequest<Shop>(`/shops/${id}`);
    },
    createShop: async (payload: { name: string; address: string }) => {
        return apiRequest<Shop>("/shops", {
            method: "POST",
            body: JSON.stringify(payload)
        });
    },
    updateShop: async (id: number, payload: { name: string; address: string }) => {
        return apiRequest<Shop>(`/shops/${id}`, {
            method: "PATCH",
            body: JSON.stringify(payload)
        });
    },
    deleteShop: async (id: number) => {
        return apiRequest<void>(`/shops/${id}`, {
            method: "DELETE"
        });
    },
    getShopTeas: async (
        id: number,
        type: string | null,
        page: number,
        pageSize: number
    ) => {
        const query = new URLSearchParams({
            page: String(page),
            pageSize: String(pageSize)
        });
        if (type) {
            query.set("type", type);
        }
        const data = await apiRequest<TeaItem[] | { items?: TeaItem[] }>(
            `/shops/${id}/teas?${query.toString()}`
        );
        return normalizeItems(data);
    }
};

export const TeaApi = {
    getTeaTypes: async () => {
        return apiRequest<TeaTypeOption[]>("/tea-types");
    },
    getTea: async (id: number) => {
        return apiRequest<TeaItem & { shop?: Shop }>(`/teas/${id}`);
    },
    createTea: async (payload: {
        name: string;
        description?: string | null;
        price: number;
        teaType: string;
        shopId: number;
    }) => {
        return apiRequest<TeaItem>("/teas", {
            method: "POST",
            body: JSON.stringify(payload)
        });
    },
    updateTea: async (
        id: number,
        payload: Partial<{
            name: string;
            description?: string | null;
            price: number;
            teaType: string;
        }>
    ) => {
        return apiRequest<TeaItem>(`/teas/${id}`, {
            method: "PATCH",
            body: JSON.stringify(payload)
        });
    },
    deleteTea: async (id: number) => {
        return apiRequest<void>(`/teas/${id}`, {
            method: "DELETE"
        });
    }
};
