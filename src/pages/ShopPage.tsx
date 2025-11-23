import React, { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Shop, TeaItem, TeaSort } from "../types";
import TeaForm from "../components/TeaForm";
import TeaList from "../components/TeaList";

type ShopDetailPageProps = {
    shops: Shop[];
    teaItems: TeaItem[];
    onCreateTeaItem: (
        shopId: number,
        payload: {
            name: string;
            description: string;
            sort: TeaSort;
            price: number;
        }
    ) => void;
    onUpdateTeaItem: (
        id: number,
        payload: {
            name: string;
            description: string;
            sort: TeaSort;
            price: number;
        }
    ) => void;
    onDeleteTeaItem: (id: number) => void;
};

const ShopPage: React.FC<ShopDetailPageProps> = ({
                                                           shops,
                                                           teaItems,
                                                           onCreateTeaItem,
                                                           onUpdateTeaItem,
                                                           onDeleteTeaItem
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
                        Магазин не найден. Возможно, он был удалён или указан неверный
                        адрес.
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
        onCreateTeaItem(shop.id, payload);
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
        onUpdateTeaItem(teaId, payload);
    };

    const handleDeleteTea = (teaId: number) => {
        onDeleteTeaItem(teaId);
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
