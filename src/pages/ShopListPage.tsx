import React from "react";
import ShopForm from "../components/ShopForm";
import ShopList from "../components/ShopList";
import type { Shop, TeaItem } from "../types";

type ShopListPageProps = {
    shops: Shop[];
    setShops: React.Dispatch<React.SetStateAction<Shop[]>>;
    setTeaItems: React.Dispatch<React.SetStateAction<TeaItem[]>>;
};

const ShopListPage: React.FC<ShopListPageProps> = ({
                                                       shops,
                                                       setShops,
                                                       setTeaItems
                                                   }) => {
    const handleCreateShop = (payload: { name: string; address: string }) => {
        const newShop: Shop = {
            id: Date.now(),
            name: payload.name,
            address: payload.address
        };

        setShops((previousShops) => [...previousShops, newShop]);
    };

    const handleClearShops = () => {
        setShops([]);
        setTeaItems([]);
    };

    const handleDeleteShop = (id: number) => {
        setShops((previousShops) =>
            previousShops.filter((shop) => shop.id !== id)
        );
        setTeaItems((previousTeaItems) =>
            previousTeaItems.filter((item) => item.shopId !== id)
        );
    };

    const handleUpdateShop = (
        id: number,
        payload: { name: string; address: string }
    ) => {
        setShops((previousShops) =>
            previousShops.map((shop) =>
                shop.id === id
                    ? {
                        ...shop,
                        name: payload.name,
                        address: payload.address
                    }
                    : shop
            )
        );
    };

    return (
        <>
            <ShopForm onCreate={handleCreateShop} />
            <ShopList
                shops={shops}
                onClear={handleClearShops}
                onDelete={handleDeleteShop}
                onUpdate={handleUpdateShop}
            />
        </>
    );
};

export default ShopListPage;
