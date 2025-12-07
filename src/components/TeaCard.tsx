import React from "react";
import { useNavigate } from "react-router-dom";
import type { TeaItem } from "../types";

type TeaCardProps = {
    teaItem: TeaItem | undefined; // teaItem может быть undefined
    onDelete: (id: number) => void;
};

const TeaCard: React.FC<TeaCardProps> = ({
                                             teaItem,
                                             onDelete
                                         }) => {
    const navigate = useNavigate();

    if (!teaItem) {
        return <div>{teaItem}</div>;
    }

    const handleEditClick = () => {
        navigate(`/tea/edit/${teaItem.id}`);
    };

    const handleDeleteClick = () => {
        onDelete(teaItem.id);
    };

    return (
        <li className="tea-item">
            <div className="tea-main">
                <div className="tea-info">
                    <div className="tea-name">{teaItem.name}</div>
                    <div className="tea-description">{teaItem.description}</div>
                    <div className="tea-meta">
                        <span className="tea-sort">{teaItem.sort}</span>
                        <span className="tea-price">{teaItem.price} ₽</span>
                    </div>
                </div>
            </div>
            <div className="tea-actions">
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

export default TeaCard;
