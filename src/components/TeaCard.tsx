import React from "react";
import { useNavigate } from "react-router-dom";
import type { TeaItem } from "../types";

type TeaCardProps = {
    teaItem: TeaItem | undefined;
    onDelete: (id: number) => void;
    teaTypeLabel?: string;
};

const TeaCard: React.FC<TeaCardProps> = ({
    teaItem,
    onDelete,
    teaTypeLabel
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
                        <span className="tea-sort">
                            {teaTypeLabel ?? teaItem.teaType}
                        </span>
                        <span className="tea-price">{teaItem.price} RUB</span>
                    </div>
                </div>
            </div>
            <div className="tea-actions">
                <button
                    type="button"
                    className="secondary-button"
                    onClick={handleEditClick}
                >
                    Edit
                </button>
                <button
                    type="button"
                    className="danger-ghost-button"
                    onClick={handleDeleteClick}
                >
                    Delete
                </button>
            </div>
        </li>
    );
};

export default TeaCard;
