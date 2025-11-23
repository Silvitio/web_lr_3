import React from "react";
import type { TeaItem, TeaSort } from "../types";
import TeaCard from "./TeaCard";

type TeaListProps = {
    items: TeaItem[];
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

const TeaList: React.FC<TeaListProps> = ({ items, onDelete, onUpdate }) => {
    if (items.length === 0) {
        return (
            <p className="empty-state">
                Пока ни одной позиции чая не добавлено. Используйте форму выше,
                чтобы создать первую.
            </p>
        );
    }

    return (
        <ul className="tea-list">
            {items.map((item) => (
                <TeaCard
                    key={item.id}
                    item={item}
                    onDelete={onDelete}
                    onUpdate={onUpdate}
                />
            ))}
        </ul>
    );
};

export default TeaList;
