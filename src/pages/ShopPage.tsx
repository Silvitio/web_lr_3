import React, { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Shop, TeaItem, TeaSort } from "../types";
import TeaForm from "../components/TeaForm";
import TeaList from "../components/TeaList";

type ShopDetailPageProps = {
    shops: Shop[];
    teaItems: TeaItem[];
    setTeaItems: React.Dispatch<React.SetStateAction<TeaItem[]>>;
};

const ShopPage: React.FC<ShopDetailPageProps> = ({
                                                           shops,
                                                           teaItems,
                                                           setTeaItems
                                                       }) => {
    const params = useParams();
    const navigate = useNavigate();

    const shopId = Number(params.shopId);
    const shop = shops.find((item) => item.id === shopId) ?? null;

    const itemsForShop = useMemo(
        () => teaItems.filter((item) => item.shopId === shopId),
        [teaItems, shopId]
    );

    if (!Number.isFinite(shopId) || shop === null) {
        return (
            <section className="detail-section">
                <div className="card">
                    <div className="detail-header">
                        <button
                            type="button"
                            className="link-button"
                            onClick={() => navigate("/")}
                        >
                            ← Вернуться к списку магазинов
                        </button>
                    </div>
                    <p className="empty-state">
                        Магазин не найден. Возможно, он был удалён или указан неверный адрес.
                    </p>
                </div>
            </section>
        );
    }

    const handleCreateTea = (payload: {
        name: string;
        description: string;
        sort: TeaSort;
        price: number;
    }) => {
        const newTeaItem: TeaItem = {
            id: Date.now(),
            shopId: shop.id,
            name: payload.name,
            description: payload.description,
            sort: payload.sort,
            price: payload.price
        };

        setTeaItems((previousItems) => [...previousItems, newTeaItem]);
    };

    const handleUpdateTea = (
        teaId: number,
        payload: {
            name: string;
            description: string;
            sort: TeaSort;
            price: number;
        }
    ) => {
        setTeaItems((previousItems) =>
            previousItems.map((item) =>
                item.id === teaId
                    ? {
                        ...item,
                        name: payload.name,
                        description: payload.description,
                        sort: payload.sort,
                        price: payload.price
                    }
                    : item
            )
        );
    };

    const handleDeleteTea = (teaId: number) => {
        setTeaItems((previousItems) =>
            previousItems.filter((item) => item.id !== teaId)
        );
    };

    return (
        <>
            <section className="detail-section">
                <div className="card">
                    <div className="detail-header">
                        <button
                            type="button"
                            className="link-button"
                            onClick={() => navigate("/")}
                        >
                            ← Все магазины
                        </button>
                        <div className="detail-title-block">
                            <h2 className="detail-title">{shop.name}</h2>
                            <p className="detail-subtitle">{shop.address}</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="form-section">
                <div className="card">
                    <h2 className="section-title">Добавить позицию чая</h2>
                    <TeaForm onCreate={handleCreateTea} />
                </div>
            </section>

            <section className="list-section">
                <div className="card">
                    <h2 className="section-title">Позиции чая</h2>
                    <TeaList
                        items={itemsForShop}
                        onDelete={handleDeleteTea}
                        onUpdate={handleUpdateTea}
                    />
                </div>
            </section>
        </>
    );
};

export default ShopPage;
