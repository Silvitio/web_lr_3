import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShopApi } from "../api";
import type { Shop } from "../types";

type ShopEditPageProps = {
    navigateBack: () => void;
};

const ShopEditPage: React.FC<ShopEditPageProps> = ({ navigateBack }) => {
    const { shopId } = useParams();
    const [shop, setShop] = useState<Shop | null>(null);
    const [name, setName] = useState("");
    const [address, setAddress] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;

        const loadShop = async () => {
            if (!shopId) {
                setIsLoading(false);
                return;
            }

            try {
                const data = await ShopApi.getShop(Number(shopId));
                if (!isMounted) {
                    return;
                }

                setShop(data);
                setName(data.name);
                setAddress(data.address);
            } catch (err) {
                if (isMounted) {
                    setError("Failed to load shop.");
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        loadShop();

        return () => {
            isMounted = false;
        };
    }, [shopId]);

    if (isLoading) {
        return <p className="empty-state">Loading...</p>;
    }

    if (!shop) {
        return <div>Shop not found.</div>;
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        setError("");

        try {
            await ShopApi.updateShop(shop.id, { name, address });
            navigateBack();
        } catch (err) {
            setError("Failed to update shop.");
        }
    };

    return (
        <section className="form-section">
            <div className="card">
                <h2 className="section-title">Edit shop</h2>
                <form onSubmit={handleSubmit}>
                    <div className="field">
                        <label htmlFor="shop-name" className="label">
                            Shop name
                        </label>
                        <input
                            id="shop-name"
                            type="text"
                            className="input"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Shop name"
                        />
                    </div>

                    <div className="field">
                        <label htmlFor="shop-address" className="label">
                            Address
                        </label>
                        <input
                            id="shop-address"
                            type="text"
                            className="input"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            placeholder="Address"
                        />
                    </div>

                    {error && <p className="error">{error}</p>}

                    <div className="actions">
                        <button type="submit" className="primary-button">
                            Save
                        </button>
                        <button
                            type="button"
                            className="ghost-button"
                            onClick={navigateBack}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default ShopEditPage;
