import React, { useState } from "react";
import type { TeaItem, TeaSort } from "../types";
import { teaSortOptions } from "../types";

type TeaCardProps = {
    item: TeaItem;
    onDelete: (id: number) => void;
    onUpdate: (
        id: number,
        payload: {
            name: string;
            description: string;
            sort: TeaSort;
            price: number;
        }
    ) => void;
};

const TeaCard: React.FC<TeaCardProps> = ({
                                             item,
                                             onDelete,
                                             onUpdate
                                         }) => {
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [draftName, setDraftName] = useState<string>(item.name);
    const [draftDescription, setDraftDescription] = useState<string>(
        item.description
    );
    const [draftSort, setDraftSort] = useState<TeaSort>(item.sort);
    const [draftPrice, setDraftPrice] = useState<string>(String(item.price));
    const [error, setError] = useState<string>("");

    const handleEditClick = () => {
        setDraftName(item.name);
        setDraftDescription(item.description);
        setDraftSort(item.sort);
        setDraftPrice(String(item.price));
        setIsEditing(true);
        setError("");
    };

    const handleCancel = () => {
        setDraftName(item.name);
        setDraftDescription(item.description);
        setDraftSort(item.sort);
        setDraftPrice(String(item.price));
        setIsEditing(false);
        setError("");
    };

    const handleSave = () => {
        const trimmedName = draftName.trim();
        const trimmedDescription = draftDescription.trim();
        const numericPrice = Number(draftPrice.replace(",", "."));

        if (!trimmedName) {
            setError("Название не может быть пустым.");
            return;
        }

        if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
            setError("Укажите корректную цену больше нуля.");
            return;
        }

        onUpdate(item.id, {
            name: trimmedName,
            description: trimmedDescription,
            sort: draftSort,
            price: numericPrice
        });

        setIsEditing(false);
        setError("");
    };

    const handleDeleteClick = () => {
        onDelete(item.id);
    };

    const formattedPrice =
        item.price % 1 === 0
            ? `${item.price} ₽`
            : `${item.price.toFixed(2)} ₽`;

    return (
        <li className="tea-item">
            <div className="tea-main">
                <div className="tea-info">
                    {isEditing ? (
                        <div className="tea-edit-fields">
                            <input
                                type="text"
                                className="input"
                                value={draftName}
                                onChange={(event) =>
                                    setDraftName(event.target.value)
                                }
                                placeholder="Название чая"
                            />
                            <select
                                className="input select"
                                value={draftSort}
                                onChange={(event) =>
                                    setDraftSort(event.target.value as TeaSort)
                                }
                            >
                                {teaSortOptions.map((option) => (
                                    <option key={option} value={option}>
                                        {option}
                                    </option>
                                ))}
                            </select>
                            <textarea
                                className="input textarea"
                                value={draftDescription}
                                onChange={(event) =>
                                    setDraftDescription(event.target.value)
                                }
                                placeholder="Описание чая"
                            />
                            <input
                                type="number"
                                className="input"
                                value={draftPrice}
                                onChange={(event) =>
                                    setDraftPrice(event.target.value)
                                }
                                min="0"
                                step="1"
                            />
                            {error && (
                                <p className="error tea-error">{error}</p>
                            )}
                        </div>
                    ) : (
                        <>
                            <div className="tea-name">{item.name}</div>
                            <div className="tea-meta">
                                <span className="tea-sort">{item.sort}</span>
                                <span className="tea-price">
                                    {formattedPrice}
                                </span>
                            </div>
                            {item.description && (
                                <div className="tea-description">
                                    {item.description}
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
            <div className="tea-actions">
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

export default TeaCard;
