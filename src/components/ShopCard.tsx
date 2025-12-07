import React from "react";
import { Link, useNavigate } from "react-router-dom";
import type { Shop } from "../types";

type ShopCardProps = {
    shop: Shop;
    onDelete: (id: number) => void;
};

const ShopCard: React.FC<ShopCardProps> = ({
                                               shop,
                                               onDelete
                                           }) => {
    const navigate = useNavigate();

    const handleEditClick = () => {
        navigate(`/shops/edit/${shop.id}`);
    };

    const handleDeleteClick = () => {
        onDelete(shop.id);
    };

    return (
        <li className="shop-item">
            <div className="shop-main">
                <div className="shop-info">
                    <Link to={`/shops/${shop.id}`} className="shop-name-link">
                        <div className="shop-name">{shop.name}</div>
                    </Link>
                    <div className="shop-address">{shop.address}</div>
                </div>
            </div>
            <div className="shop-actions">
                <button
                    type="button"
                    className="secondary-button"
                    onClick={handleEditClick}
                >
                    Редактировать
                </button>
                <button
                    type="button"
                    className="danger-ghost-button"
                    onClick={handleDeleteClick}
                >
                    Удалить
                </button>
            </div>
        </li>
    );
};

export default ShopCard;
