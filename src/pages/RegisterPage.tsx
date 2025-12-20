import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthApi } from "../api";

const RegisterPage: React.FC = () => {
    const navigate = useNavigate();
    const [login, setLogin] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const trimmedLogin = login.trim();
        const trimmedEmail = email.trim();

        if (!trimmedLogin || !trimmedEmail || !password) {
            setError("Fill in login, email, and password.");
            return;
        }

        setIsSubmitting(true);
        setError("");

        try {
            await AuthApi.register({
                login: trimmedLogin,
                email: trimmedEmail,
                password
            });
            navigate("/login");
        } catch (err) {
            setError("Registration failed. Check the data and try again." + err);
        } finally {
            setIsSubmitting(false);
        }
    };

    const isSubmitDisabled =
        isSubmitting || !login.trim() || !email.trim() || !password;

    return (
        <section className="form-section">
            <div className="card">
                <h2 className="section-title">Register</h2>
                <form onSubmit={handleSubmit} className="form">
                    <div className="form-grid">
                        <div className="field">
                            <label htmlFor="register-login" className="label">
                                Login
                            </label>
                            <input
                                id="register-login"
                                type="text"
                                className="input"
                                value={login}
                                onChange={(event) => setLogin(event.target.value)}
                            />
                        </div>

                        <div className="field">
                            <label htmlFor="register-email" className="label">
                                Email
                            </label>
                            <input
                                id="register-email"
                                type="email"
                                className="input"
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                            />
                        </div>

                        <div className="field">
                            <label htmlFor="register-password" className="label">
                                Password
                            </label>
                            <input
                                id="register-password"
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
                            Create account
                        </button>
                        <Link to="/login" className="ghost-button">
                            I already have an account
                        </Link>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default RegisterPage;
