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
    const nextThemeLabel =
        theme === "light" ? "Тёмная тема" : "Светлая тема";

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
                >
                    {nextThemeLabel}
                </button>
            </div>
        </header>
    );
};

export default Header;
