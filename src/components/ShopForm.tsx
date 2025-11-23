import React, {type FormEvent, useState } from "react";

type ShopFormProps = {
    onCreate: (payload: { name: string; address: string }) => void;
};

const ShopForm: React.FC<ShopFormProps> = ({ onCreate }) => {
    const [name, setName] = useState<string>("");
    const [address, setAddress] = useState<string>("");
    const [error, setError] = useState<string>("");

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const trimmedName = name.trim();
        const trimmedAddress = address.trim();

        if (!trimmedName || !trimmedAddress) {
            setError("Пожалуйста, заполните и «Название», и «Адрес».");
            return;
        }

        onCreate({ name: trimmedName, address: trimmedAddress });

        setName("");
        setAddress("");
        setError("");
    };

    const isAddDisabled = !name.trim() || !address.trim();

    return (
        <section className="form-section">
            <div className="card">
                <h2 className="section-title">Добавить новый магазин</h2>
                <form onSubmit={handleSubmit} className="form">
                    <div className="form-grid">
                        <div className="field">
                            <label htmlFor="shop-name" className="label">
                                Название
                            </label>
                            <input
                                id="shop-name"
                                type="text"
                                className="input"
                                value={name}
                                onChange={(event) => setName(event.target.value)}
                                placeholder="Например, «Чайная лавка на Арбате»"
                            />
                        </div>

                        <div className="field">
                            <label htmlFor="shop-address" className="label">
                                Адрес
                            </label>
                            <input
                                id="shop-address"
                                type="text"
                                className="input"
                                value={address}
                                onChange={(event) => setAddress(event.target.value)}
                                placeholder="Город, улица, дом"
                            />
                        </div>
                    </div>

                    {error && <p className="error">{error}</p>}

                    <div className="actions">
                        <button
                            type="submit"
                            className="primary-button"
                            disabled={isAddDisabled}
                        >
                            Добавить
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default ShopForm;
