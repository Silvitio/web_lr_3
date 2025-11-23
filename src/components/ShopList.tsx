import React from "react";
import type { Shop } from "../types";
import ShopCard from "./ShopCard";

type ShopListProps = {
    shops: Shop[];
    onClear: () => void;
    onDelete: (id: number) => void;
    onUpdate: (id: number, payload: { name: string; address: string }) => void;
};

const ShopList: React.FC<ShopListProps> = ({
                                               shops,
                                               onClear,
                                               onDelete,
                                               onUpdate
                                           }) => {
    const hasShops = shops.length > 0;

    return (
        <section className="list-section">
            <div className="card">
                <h2 className="section-title">Все магазины</h2>
                {!hasShops ? (
                    <p className="empty-state">
                        Пока ни одного магазина не добавлено. Заполните форму выше, чтобы
                        начать.
                    </p>
                ) : (
                    <>
                        <ul className="shop-list">
                            {shops.map((shop, index) => (
                                <ShopCard
                                    key={shop.id}
                                    shop={shop}
                                    index={index}
                                    onDelete={onDelete}
                                    onUpdate={onUpdate}
                                />
                            ))}
                        </ul>
                        <div className="list-actions">
                            <button
                                type="button"
                                className="danger-button"
                                onClick={onClear}
                            >
                                Удалить все магазины
                            </button>
                        </div>
                    </>
                )}
            </div>
        </section>
    );
};

export default ShopList;
