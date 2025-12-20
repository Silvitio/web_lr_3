import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    server: {
        proxy: {
            "/auth": "http://localhost:3000",
            "/shops": "http://localhost:3000",
            "/teas": "http://localhost:3000",
            "/tea-types": "http://localhost:3000",
            "/me": "http://localhost:3000",
            "/users": "http://localhost:3000"
        }
    }
});
