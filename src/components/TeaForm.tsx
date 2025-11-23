import React, {type FormEvent, useState } from "react";
import type { TeaSort } from "../types";
import { teaSortOptions } from "../types";

type TeaFormProps = {
    onCreate: (payload: {
        name: string;
        description: string;
        sort: TeaSort;
        price: number;
    }) => void;
};

const TeaForm: React.FC<TeaFormProps> = ({ onCreate }) => {
    const [name, setName] = useState<string>("");
    const [description, setDescription] = useState<string>("");
    const [sort, setSort] = useState<TeaSort>("Шу Пуэр");
    const [price, setPrice] = useState<string>("");
    const [error, setError] = useState<string>("");

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const trimmedName = name.trim();
        const trimmedDescription = description.trim();
        const numericPrice = Number(price.replace(",", "."));

        if (!trimmedName) {
            setError("Пожалуйста, укажите название чая.");
            return;
        }

        if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
            setError("Пожалуйста, укажите корректную цену больше нуля.");
            return;
        }

        onCreate({
            name: trimmedName,
            description: trimmedDescription,
            sort,
            price: numericPrice
        });

        setName("");
        setDescription("");
        setPrice("");
        setSort("Шу Пуэр");
        setError("");
    };

    const isSubmitDisabled = !name.trim() || !price.trim();

    return (
        <form className="form" onSubmit={handleSubmit}>
            <div className="form-grid-tea">
                <div className="field">
                    <label htmlFor="tea-name" className="label">
                        Название
                    </label>
                    <input
                        id="tea-name"
                        type="text"
                        className="input"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Например, «Молочный улун»"
                    />
                </div>

                <div className="field">
                    <label htmlFor="tea-sort" className="label">
                        Сорт
                    </label>
                    <select
                        id="tea-sort"
                        className="input select"
                        value={sort}
                        onChange={(event) => setSort(event.target.value as TeaSort)}
                    >
                        {teaSortOptions.map((option) => (
                            <option key={option} value={option}>
                                {option}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="field field-full">
                    <label htmlFor="tea-description" className="label">
                        Описание
                    </label>
                    <textarea
                        id="tea-description"
                        className="input textarea"
                        value={description}
                        onChange={(event) => setDescription(event.target.value)}
                        placeholder="Кратко опишите вкус, аромат и особенности чая."
                    />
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
                        onChange={(event) => setPrice(event.target.value)}
                        placeholder="Например, 350"
                        min="0"
                        step="1"
                    />
                </div>
            </div>

            {error && <p className="error">{error}</p>}

            <div className="actions">
                <button
                    type="submit"
                    className="primary-button"
                    disabled={isSubmitDisabled}
                >
                    Добавить позицию
                </button>
            </div>
        </form>
    );
};

export default TeaForm;
