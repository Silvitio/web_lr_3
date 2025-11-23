import React from "react";
import type { Shop } from "../types";

type ShopCardProps = {
    shop: Shop;
    index: number;
};

const ShopCard: React.FC<ShopCardProps> = ({ shop, index }) => {
    return (
        <li className="shop-item">
            <div className="shop-badge">{index + 1}</div>
            <div className="shop-info">
                <div className="shop-name">{shop.name}</div>
                <div className="shop-address">{shop.address}</div>
            </div>
        </li>
    );
};

export default ShopCard;
