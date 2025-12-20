import React from "react";
import type { Shop } from "../types";
import ShopCard from "./ShopCard";

type ShopListProps = {
    shops: Shop[];
    onClear: () => void;
    onDelete: (id: number) => void;
};

const ShopList: React.FC<ShopListProps> = ({
    shops,
    onClear,
    onDelete
}) => {
    const hasShops = shops.length > 0;

    return (
        <section className="list-section">
            <div className="card">
                <h2 className="section-title">Shops</h2>
                {!hasShops ? (
                    <p className="empty-state">
                        No shops yet. Add the first one.
                    </p>
                ) : (
                    <>
                        <ul className="shop-list">
                            {shops.map((shop) => (
                                <ShopCard
                                    key={shop.id}
                                    shop={shop}
                                    onDelete={onDelete}
                                />
                            ))}
                        </ul>
                        <div className="list-actions">
                            <button
                                type="button"
                                className="danger-button"
                                onClick={onClear}
                            >
                                Delete all shops
                            </button>
                        </div>
                    </>
                )}
            </div>
        </section>
    );
};

export default ShopList;
