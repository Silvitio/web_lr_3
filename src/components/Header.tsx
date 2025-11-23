import React from "react";

type HeaderProps = {
    title: string;
    subtitle: string;
    theme: "light" | "dark";
    onToggleTheme: () => void;
};

const Header: React.FC<HeaderProps> = ({
                                           title,
                                           subtitle,
                                           theme,
                                           onToggleTheme
                                       }) => {
    const isLight = theme === "light";
    const ariaLabel = isLight
        ? "Включить тёмную тему"
        : "Включить светлую тему";

    return (
        <header className="header">
            <div className="header-main">
                <div>
                    <h1 className="title">{title}</h1>
                    <p className="subtitle">{subtitle}</p>
                </div>
                <button
                    type="button"
                    className="theme-toggle"
                    onClick={onToggleTheme}
                    aria-label={ariaLabel}
                >
                    {isLight ? (
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-moon"
                        >
                            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                        </svg>
                    ) : (
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-sun"
                        >
                            <circle cx="12" cy="12" r="4" />
                            <path d="M12 2v2" />
                            <path d="M12 20v2" />
                            <path d="m4.93 4.93 1.41 1.41" />
                            <path d="m17.66 17.66 1.41 1.41" />
                            <path d="M2 12h2" />
                            <path d="M20 12h2" />
                            <path d="m6.34 17.66-1.41 1.41" />
                            <path d="m19.07 4.93-1.41 1.41" />
                        </svg>
                    )}
                </button>
            </div>
        </header>
    );
};

export default Header;
