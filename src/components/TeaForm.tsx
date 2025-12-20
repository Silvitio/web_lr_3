import React, { type FormEvent, useEffect, useState } from "react";
import type { TeaTypeOption } from "../types";

type TeaFormProps = {
    onCreate: (payload: {
        name: string;
        description: string;
        teaType: string;
        price: number;
    }) => void;
    teaTypes: TeaTypeOption[];
};

const TeaForm: React.FC<TeaFormProps> = ({ onCreate, teaTypes }) => {
    const [name, setName] = useState<string>("");
    const [description, setDescription] = useState<string>("");
    const [teaType, setTeaType] = useState<string>("");
    const [price, setPrice] = useState<string>("");
    const [error, setError] = useState<string>("");

    useEffect(() => {
        if (!teaType && teaTypes.length > 0) {
            setTeaType(teaTypes[0].value);
        }
    }, [teaType, teaTypes]);

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const trimmedName = name.trim();
        const trimmedDescription = description.trim();
        const numericPrice = Number(price.replace(",", "."));

        if (!trimmedName) {
            setError("Enter a tea name.");
            return;
        }

        if (!teaType) {
            setError("Select a tea type.");
            return;
        }

        if (!Number.isFinite(numericPrice) || numericPrice < 0) {
            setError("Price must be a non-negative number.");
            return;
        }

        onCreate({
            name: trimmedName,
            description: trimmedDescription,
            teaType,
            price: numericPrice
        });

        setName("");
        setDescription("");
        setPrice("");
        setTeaType(teaTypes[0]?.value ?? "");
        setError("");
    };

    const isSubmitDisabled = !name.trim() || !price.trim() || !teaType;

    return (
        <form className="form" onSubmit={handleSubmit}>
            <div className="form-grid-tea">
                <div className="field">
                    <label htmlFor="tea-name" className="label">
                        Tea name
                    </label>
                    <input
                        id="tea-name"
                        type="text"
                        className="input"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                    />
                </div>

                <div className="field">
                    <label htmlFor="tea-type" className="label">
                        Tea type
                    </label>
                    <select
                        id="tea-type"
                        className="input select"
                        value={teaType}
                        onChange={(event) => setTeaType(event.target.value)}
                    >
                        {teaTypes.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="field field-full">
                    <label htmlFor="tea-description" className="label">
                        Description
                    </label>
                    <textarea
                        id="tea-description"
                        className="input textarea"
                        value={description}
                        onChange={(event) => setDescription(event.target.value)}
                    />
                </div>

                <div className="field">
                    <label htmlFor="tea-price" className="label">
                        Price
                    </label>
                    <input
                        id="tea-price"
                        type="number"
                        className="input"
                        value={price}
                        onChange={(event) => setPrice(event.target.value)}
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
                    Add tea
                </button>
            </div>
        </form>
    );
};

export default TeaForm;
