import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { TeaApi } from "../api";
import type { TeaItem, TeaTypeOption } from "../types";

const TeaEditPage: React.FC = () => {
    const { teaId } = useParams();
    const navigate = useNavigate();

    const [tea, setTea] = useState<TeaItem | null>(null);
    const [shopId, setShopId] = useState<number | null>(null);
    const [teaTypes, setTeaTypes] = useState<TeaTypeOption[]>([]);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [teaType, setTeaType] = useState("");
    const [price, setPrice] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;

        const loadTea = async () => {
            if (!teaId) {
                setIsLoading(false);
                return;
            }

            try {
                const [teaData, types] = await Promise.all([
                    TeaApi.getTea(Number(teaId)),
                    TeaApi.getTeaTypes()
                ]);

                if (!isMounted) {
                    return;
                }

                setTea(teaData);
                setShopId(teaData.shopId ?? teaData.shop?.id ?? null);
                setName(teaData.name);
                setDescription(teaData.description ?? "");
                setTeaType(teaData.teaType);
                setPrice(String(teaData.price));
                setTeaTypes(types);
            } catch (err) {
                if (isMounted) {
                    setError("Failed to load tea details.");
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        loadTea();

        return () => {
            isMounted = false;
        };
    }, [teaId]);

    if (isLoading) {
        return <p className="empty-state">Loading...</p>;
    }

    if (!tea) {
        return <div>Tea not found.</div>;
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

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

        setError("");

        try {
            await TeaApi.updateTea(tea.id, {
                name: trimmedName,
                description: trimmedDescription || null,
                teaType,
                price: numericPrice
            });

            navigate(shopId ? `/shops/${shopId}` : "/");
        } catch (err) {
            setError("Failed to update tea.");
        }
    };

    return (
        <section className="form-section">
            <div className="card">
                <h2 className="section-title">Edit tea</h2>
                <form onSubmit={handleSubmit}>
                    <div className="field">
                        <label htmlFor="tea-name" className="label">
                            Tea name
                        </label>
                        <input
                            id="tea-name"
                            type="text"
                            className="input"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Tea name"
                        />
                    </div>

                    <div className="field">
                        <label htmlFor="tea-description" className="label">
                            Description
                        </label>
                        <textarea
                            id="tea-description"
                            className="input textarea"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Description"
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
                            onChange={(e) => setTeaType(e.target.value)}
                        >
                            {teaTypes.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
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
                            onChange={(e) => setPrice(e.target.value)}
                            min="0"
                            step="1"
                        />
                    </div>

                    {error && <p className="error">{error}</p>}

                    <div className="actions">
                        <button type="submit" className="primary-button">
                            Save
                        </button>
                        <button
                            type="button"
                            className="ghost-button"
                            onClick={() => navigate(shopId ? `/shops/${shopId}` : "/")}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default TeaEditPage;
