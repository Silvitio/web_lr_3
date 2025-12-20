import React from "react";
import type { TeaItem, TeaTypeOption } from "../types";
import TeaCard from "./TeaCard";

type TeaListProps = {
    items: TeaItem[];
    teaTypes: TeaTypeOption[];
    selectedType: string | "all";
    onTypeChange: (value: string | "all") => void;
    onDelete: (id: number) => void;
    teaTypeLabelMap: Record<string, string>;
};

const TeaList: React.FC<TeaListProps> = ({
    items,
    teaTypes,
    selectedType,
    onTypeChange,
    onDelete,
    teaTypeLabelMap
}) => {
    const handleTypeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const value = event.target.value as string | "all";
        onTypeChange(value);
    };

    return (
        <>
            <div className="tea-filter-row">
                <span className="tea-filter-label">Filter by type:</span>
                <select
                    className="input select tea-filter-select"
                    value={selectedType}
                    onChange={handleTypeChange}
                >
                    <option value="all">All types</option>
                    {teaTypes.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            </div>

            {items.length === 0 ? (
                <p className="empty-state">No tea items found.</p>
            ) : (
                <ul className="tea-list">
                    {items.map((item) => (
                        <TeaCard
                            key={item.id}
                            teaItem={item}
                            onDelete={onDelete}
                            teaTypeLabel={teaTypeLabelMap[item.teaType]}
                        />
                    ))}
                </ul>
            )}
        </>
    );
};

export default TeaList;
