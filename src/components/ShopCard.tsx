import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Shop } from "../types";

type ShopCardProps = {
    shop: Shop;
    onDelete: (id: number) => void;
    onUpdate: (id: number, payload: { name: string; address: string }) => void;
};

const ShopCard: React.FC<ShopCardProps> = ({
                                               shop,
                                               onDelete,
                                               onUpdate
                                           }) => {
    const navigate = useNavigate();
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [draftName, setDraftName] = useState<string>(shop.name);
    const [draftAddress, setDraftAddress] = useState<string>(shop.address);
    const [error, setError] = useState<string>("");

    const handleOpenDetails = () => {
        if (isEditing) {
            return;
        }
        navigate(`/shops/${shop.id}`);
    };

    const handleEditClick = () => {
        setDraftName(shop.name);
        setDraftAddress(shop.address);
        setIsEditing(true);
        setError("");
    };

    const handleCancel = () => {
        setDraftName(shop.name);
        setDraftAddress(shop.address);
        setIsEditing(false);
        setError("");
    };

    const handleSave = () => {
        const trimmedName = draftName.trim();
        const trimmedAddress = draftAddress.trim();

        if (!trimmedName || !trimmedAddress) {
            setError("Название и адрес не могут быть пустыми.");
            return;
        }

        onUpdate(shop.id, { name: trimmedName, address: trimmedAddress });
        setIsEditing(false);
        setError("");
    };

    const handleDeleteClick = () => {
        onDelete(shop.id);
    };

    return (
        <li className="shop-item">
            <div
                className="shop-main"
                onClick={handleOpenDetails}
                style={{ cursor: isEditing ? "default" : "pointer" }}
            >
                <div className="shop-info">
                    {isEditing ? (
                        <div className="shop-edit-fields">
                            <input
                                type="text"
                                className="input"
                                value={draftName}
                                onChange={(event) =>
                                    setDraftName(event.target.value)
                                }
                                placeholder="Название магазина"
                            />
                            <input
                                type="text"
                                className="input"
                                value={draftAddress}
                                onChange={(event) =>
                                    setDraftAddress(event.target.value)
                                }
                                placeholder="Адрес магазина"
                            />
                            {error && (
                                <p className="error shop-error">{error}</p>
                            )}
                        </div>
                    ) : (
                        <>
                            <div className="shop-name">{shop.name}</div>
                            <div className="shop-address">
                                {shop.address}
                            </div>
                        </>
                    )}
                </div>
            </div>
            <div className="shop-actions">
                {isEditing ? (
                    <>
                        <button
                            type="button"
                            className="secondary-button"
                            onClick={handleSave}
                        >
                            Сохранить
                        </button>
                        <button
                            type="button"
                            className="ghost-button"
                            onClick={handleCancel}
                        >
                            Отмена
                        </button>
                    </>
                ) : (
                    <>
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
                    </>
                )}
            </div>
        </li>
    );
};

export default ShopCard;
