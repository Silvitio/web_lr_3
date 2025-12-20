import React, { useEffect, useState } from "react";
import { ShopApi } from "../api";
import ShopForm from "../components/ShopForm";
import ShopList from "../components/ShopList";
import type { Shop } from "../types";

const ShopListPage: React.FC = () => {
    const [shops, setShops] = useState<Shop[]>([]);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;

        const loadShops = async () => {
            try {
                const data = await ShopApi.getShops();
                if (isMounted) {
                    setShops(data);
                }
            } catch (err) {
                if (isMounted) {
                    setError("Failed to load shops.");
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        loadShops();

        return () => {
            isMounted = false;
        };
    }, []);

    const handleCreateShop = async (payload: { name: string; address: string }) => {
        setError("");

        try {
            const newShop = await ShopApi.createShop(payload);
            setShops((previousShops) => [...previousShops, newShop]);
        } catch (err) {
            setError("Failed to create shop.");
        }
    };

    const handleClearShops = async () => {
        setError("");

        try {
            for (const shop of shops) {
                await ShopApi.deleteShop(shop.id);
            }
            setShops([]);
        } catch (err) {
            setError("Failed to clear shops.");
        }
    };

    const handleDeleteShop = async (id: number) => {
        setError("");

        try {
            await ShopApi.deleteShop(id);
            setShops((previousShops) =>
                previousShops.filter((shop) => shop.id !== id)
            );
        } catch (err) {
            setError("Failed to delete shop.");
        }
    };

    return (
        <>
            <ShopForm onCreate={handleCreateShop} />
            {error && <p className="error">{error}</p>}
            {isLoading ? (
                <p className="empty-state">Loading...</p>
            ) : (
                <ShopList
                    shops={shops}
                    onClear={handleClearShops}
                    onDelete={handleDeleteShop}
                />
            )}
        </>
    );
};

export default ShopListPage;
