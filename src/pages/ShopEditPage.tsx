import React, { useState } from "react";
import { useParams } from "react-router-dom";
import type { Shop } from "../types";

type ShopEditPageProps = {
    shops: Shop[];
    setShops: React.Dispatch<React.SetStateAction<Shop[]>>;
    navigateBack: () => void;
};

const ShopEditPage: React.FC<ShopEditPageProps> = ({
                                                       shops,
                                                       setShops,
                                                       navigateBack
                                                   }) => {
    const { shopId } = useParams();
    const shop = shops.find((s) => s.id === Number(shopId));

    if (!shop) {
        return <div>Магазин не найден</div>;
    }

    const [name, setName] = useState(shop.name);
    const [address, setAddress] = useState(shop.address);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const updatedShop = { ...shop, name, address };
        setShops((prevShops) =>
            prevShops.map((s) => (s.id === shop.id ? updatedShop : s))
        );

        navigateBack();
    };

    return (
        <section className="form-section">
            <div className="card">
                <h2 className="section-title">Редактировать магазин</h2>
                <form onSubmit={handleSubmit}>
                    <div className="field">
                        <label htmlFor="shop-name" className="label">
                            Название
                        </label>
                        <input
                            id="shop-name"
                            type="text"
                            className="input"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Название магазина"
                        />
                    </div>

                    <div className="field">
                        <label htmlFor="shop-address" className="label">
                            Адрес
                        </label>
                        <input
                            id="shop-address"
                            type="text"
                            className="input"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            placeholder="Адрес магазина"
                        />
                    </div>

                    <div className="actions">
                        <button type="submit" className="primary-button">
                            Сохранить
                        </button>
                        <button
                            type="button"
                            className="ghost-button"
                            onClick={navigateBack}
                        >
                            Отмена
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default ShopEditPage;
