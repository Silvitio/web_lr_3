import React from "react";
import ShopForm from "../components/ShopForm";
import ShopList from "../components/ShopList";
import type { Shop } from "../types";

type ShopListPageProps = {
    shops: Shop[];
    onCreateShop: (payload: { name: string; address: string }) => void;
    onClearShops: () => void;
    onDeleteShop: (id: number) => void;
    onUpdateShop: (
        id: number,
        payload: { name: string; address: string }
    ) => void;
};

const ShopListPage: React.FC<ShopListPageProps> = ({
                                                       shops,
                                                       onCreateShop,
                                                       onClearShops,
                                                       onDeleteShop,
                                                       onUpdateShop
                                                   }) => {
    return (
        <>
            <ShopForm onCreate={onCreateShop} />
            <ShopList
                shops={shops}
                onClear={onClearShops}
                onDelete={onDeleteShop}
                onUpdate={onUpdateShop}
            />
        </>
    );
};

export default ShopListPage;
