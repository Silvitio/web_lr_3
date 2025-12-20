import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthApi } from "../api";
import type { User } from "../types";

type LoginPageProps = {
    onAuth: (user: User, accessToken: string) => void;
};

const LoginPage: React.FC<LoginPageProps> = ({ onAuth }) => {
    const navigate = useNavigate();
    const [login, setLogin] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const trimmedLogin = login.trim();
        if (!trimmedLogin || !password) {
            setError("Enter login (or email) and password.");
            return;
        }

        setIsSubmitting(true);
        setError("");

        try {
            const response = await AuthApi.login({
                login: trimmedLogin,
                password
            });

            onAuth(
                { id: response.id, login: response.login, email: response.email },
                response.accessToken
            );
            navigate("/");
        } catch (err) {
            setError("Login failed. Check your credentials and try again." + err);
        } finally {
            setIsSubmitting(false);
        }
    };

    const isSubmitDisabled = isSubmitting || !login.trim() || !password;

    return (
        <section className="form-section">
            <div className="card">
                <h2 className="section-title">Sign in</h2>
                <form onSubmit={handleSubmit} className="form">
                    <div className="form-grid">
                        <div className="field">
                            <label htmlFor="login" className="label">
                                Login or email
                            </label>
                            <input
                                id="login"
                                type="text"
                                className="input"
                                value={login}
                                onChange={(event) => setLogin(event.target.value)}
                            />
                        </div>

                        <div className="field">
                            <label htmlFor="password" className="label">
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                className="input"
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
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
                            Sign in
                        </button>
                        <Link to="/register" className="ghost-button">
                            Register
                        </Link>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default LoginPage;
