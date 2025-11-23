import React, { useState } from "react";
import type { TeaItem, TeaSort } from "../types";
import { teaSortOptions } from "../types";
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
    const [selectedSort, setSelectedSort] = useState<TeaSort | "all">("all");

    const handleSortChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const value = event.target.value as TeaSort | "all";
        setSelectedSort(value);
    };

    const filteredItems =
        selectedSort === "all"
            ? items
            : items.filter((item) => item.sort === selectedSort);

    return (
        <>
            <div className="tea-filter-row">
                <span className="tea-filter-label">Фильтр по сорту:</span>
                <select
                    className="input select tea-filter-select"
                    value={selectedSort}
                    onChange={handleSortChange}
                >
                    <option value="all">Все сорта</option>
                    {teaSortOptions.map((option) => (
                        <option key={option} value={option}>
                            {option}
                        </option>
                    ))}
                </select>
            </div>

            {filteredItems.length === 0 ? (
                <p className="empty-state">
                    Под выбранный фильтр пока нет ни одной позиции чая. Измените
                    сорт или добавьте новую позицию.
                </p>
            ) : (
                <ul className="tea-list">
                    {filteredItems.map((item) => (
                        <TeaCard
                            key={item.id}
                            item={item}
                            onDelete={onDelete}
                            onUpdate={onUpdate}
                        />
                    ))}
                </ul>
            )}
        </>
    );
};

export default TeaList;
