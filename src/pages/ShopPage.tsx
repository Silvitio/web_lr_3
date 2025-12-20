import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ShopApi, TeaApi } from "../api";
import TeaForm from "../components/TeaForm";
import TeaList from "../components/TeaList";
import type { Shop, TeaItem, TeaTypeOption } from "../types";

const TEAS_PAGE_SIZE = 5;

const ShopPage: React.FC = () => {
    const params = useParams();
    const navigate = useNavigate();

    const shopId = Number(params.shopId);

    const [shop, setShop] = useState<Shop | null>(null);
    const [teaItems, setTeaItems] = useState<TeaItem[]>([]);
    const [allTeaItems, setAllTeaItems] = useState<TeaItem[]>([]);
    const [teaTypes, setTeaTypes] = useState<TeaTypeOption[]>([]);
    const [selectedType, setSelectedType] = useState<string | "all">("all");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(true);

    const teaTypeLabelMap = useMemo(() => {
        return teaTypes.reduce<Record<string, string>>((acc, option) => {
            acc[option.value] = option.label;
            return acc;
        }, {});
    }, [teaTypes]);

    const loadShop = async (applyToList: boolean) => {
        if (!Number.isFinite(shopId)) {
            return;
        }

        const shopData = await ShopApi.getShop(shopId);
        setShop(shopData);
        const shopTeas = shopData.teas ?? [];
        setAllTeaItems(shopTeas);
        if (applyToList) {
            setTeaItems(shopTeas);
        }
    };

    const loadFilteredTeas = async (typeValue: string | "all") => {
        if (!Number.isFinite(shopId)) {
            return;
        }

        if (typeValue === "all") {
            await loadShop(true);
            return;
        }

        const items = await ShopApi.getShopTeas(
            shopId,
            typeValue,
            1,
            TEAS_PAGE_SIZE
        );
        setTeaItems(items);
    };

    useEffect(() => {
        let isMounted = true;

        const loadData = async () => {
            if (!Number.isFinite(shopId)) {
                setIsLoading(false);
                return;
            }

            try {
                const [shopData, types] = await Promise.all([
                    ShopApi.getShop(shopId),
                    TeaApi.getTeaTypes()
                ]);

                if (!isMounted) {
                    return;
                }

                setShop(shopData);
                const shopTeas = shopData.teas ?? [];
                setAllTeaItems(shopTeas);
                setTeaItems(shopTeas);
                setTeaTypes(types);
            } catch (err) {
                if (isMounted) {
                    setError("Failed to load shop data.");
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        loadData();

        return () => {
            isMounted = false;
        };
    }, [shopId]);

    if (!Number.isFinite(shopId)) {
        return (
            <section className="detail-section">
                <div className="card">
                    <div className="detail-header">
                        <button
                            type="button"
                            className="link-button"
                            onClick={() => navigate("/")}
                        >
                            Back to shops
                        </button>
                    </div>
                    <p className="empty-state">
                        Shop id is invalid. Go back and choose another shop.
                    </p>
                </div>
            </section>
        );
    }

    if (isLoading) {
        return <p className="empty-state">Loading...</p>;
    }

    if (!shop) {
        return <p className="empty-state">Shop not found.</p>;
    }

    const handleCreateTea = async (payload: {
        name: string;
        description: string;
        teaType: string;
        price: number;
    }) => {
        setError("");

        try {
            await TeaApi.createTea({
                name: payload.name,
                description: payload.description || null,
                teaType: payload.teaType,
                price: payload.price,
                shopId: shop.id
            });
            if (selectedType === "all") {
                await loadShop(true);
            } else {
                await loadShop(false);
                await loadFilteredTeas(selectedType);
            }
        } catch (err) {
            setError("Failed to create tea.");
        }
    };

    const handleDeleteTea = async (teaId: number) => {
        setError("");

        try {
            await TeaApi.deleteTea(teaId);
            if (selectedType === "all") {
                await loadShop(true);
            } else {
                await loadShop(false);
                await loadFilteredTeas(selectedType);
            }
        } catch (err) {
            setError("Failed to delete tea.");
        }
    };

    const handleTeaTypeChange = async (value: string | "all") => {
        setSelectedType(value);
        setError("");

        try {
            await loadFilteredTeas(value);
        } catch (err) {
            setError("Failed to filter tea.");
        }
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
                            Back to shops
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
                    <h2 className="section-title">Add tea</h2>
                    <TeaForm onCreate={handleCreateTea} teaTypes={teaTypes} />
                </div>
            </section>

            <section className="list-section">
                <div className="card">
                    <h2 className="section-title">Tea list</h2>
                    {error && <p className="error">{error}</p>}
                    <TeaList
                        items={teaItems}
                        teaTypes={teaTypes}
                        selectedType={selectedType}
                        onTypeChange={handleTeaTypeChange}
                        onDelete={handleDeleteTea}
                        teaTypeLabelMap={teaTypeLabelMap}
                    />
                </div>
            </section>
        </>
    );
};

export default ShopPage;
