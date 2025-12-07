import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { TeaItem, TeaSort } from "../types";
import { teaSortOptions } from "../types";

type TeaEditPageProps = {
    teaItems: TeaItem[];
    setTeaItems: React.Dispatch<React.SetStateAction<TeaItem[]>>;
};

const TeaEditPage: React.FC<TeaEditPageProps> = ({
                                                     teaItems,
                                                     setTeaItems
                                                 }) => {
    const { teaId } = useParams();
    const navigate = useNavigate();

    // Ищем чай по ID
    const tea = teaItems.find((item) => item.id === Number(teaId));

    if (!tea) {
        return <div>Позиция чая не найдена</div>;
    }

    const [name, setName] = useState(tea.name);
    const [description, setDescription] = useState(tea.description);
    const [sort, setSort] = useState<TeaSort>(tea.sort);
    const [price, setPrice] = useState(String(tea.price));

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const updatedTea: TeaItem = { ...tea, name, description, sort, price: parseFloat(price) };

        setTeaItems((prevItems) =>
            prevItems.map((item) =>
                item.id === tea.id ? updatedTea : item
            )
        );

        navigate(`/shops/${tea.shopId}`);
    };

    return (
        <section className="form-section">
            <div className="card">
                <h2 className="section-title">Редактировать позицию чая</h2>
                <form onSubmit={handleSubmit}>
                    <div className="field">
                        <label htmlFor="tea-name" className="label">
                            Название
                        </label>
                        <input
                            id="tea-name"
                            type="text"
                            className="input"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Название чая"
                        />
                    </div>

                    <div className="field">
                        <label htmlFor="tea-description" className="label">
                            Описание
                        </label>
                        <textarea
                            id="tea-description"
                            className="input textarea"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Описание чая"
                        />
                    </div>

                    <div className="field">
                        <label htmlFor="tea-sort" className="label">
                            Сорт чая
                        </label>
                        <select
                            id="tea-sort"
                            className="input select"
                            value={sort}
                            onChange={(e) => setSort(e.target.value as TeaSort)}
                        >
                            {teaSortOptions.map((option) => (
                                <option key={option} value={option}>
                                    {option}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="field">
                        <label htmlFor="tea-price" className="label">
                            Цена
                        </label>
                        <input
                            id="tea-price"
                            type="number"
                            className="input"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            min="0"
                            step="1"
                        />
                    </div>

                    <div className="actions">
                        <button type="submit" className="primary-button">
                            Сохранить
                        </button>
                        <button
                            type="button"
                            className="ghost-button"
                            onClick={() => navigate(`/shops/${tea.shopId}`)}
                        >
                            Отмена
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default TeaEditPage;
