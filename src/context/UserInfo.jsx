import React, {createContext, useContext, useState} from "react";

const ThemeContext = createContext(null);

const UserInfo = () => {
    const {theme, onToggleTheme} = useContext(ThemeContext);

    const styles = {
        light: {
            background: "#fff", color: "#333", border: "1px solid #ccc",
        }, dark: {
            background: "#333", color: "#fff", border: "1px solid #666",
        },
    };

    return (<div style={{...styles[theme], padding: 16, borderRadius: 8}}>
        <p>Привет, пользователь!</p>
        <p>
            Текущая тема: <strong>{theme}</strong>
        </p>
        <button
            onClick={onToggleTheme}
            style={{marginTop: 8, padding: "4px 12px", cursor: "pointer"}}
        >
            Переключить тему
        </button>
    </div>);
};

const Card = () => {
    return (<div style={{padding: 12, border: "1px dashed #999"}}>
        <h4>Card (уровень 3)</h4>
        <UserInfo/>
    </div>);
};

const Content = () => {
    return (<div style={{padding: 12, border: "1px dashed #aaa"}}>
        <h3>Content (уровень 2)</h3>
        <Card/>
    </div>);
};

const Page = () => {
    return (<div style={{padding: 12, border: "1px dashed #bbb"}}>
        <h2>Page (уровень 1)</h2>
        <Content/>
    </div>);
};

export const App = () => {
    const [theme, setTheme] = useState("light");

    const handleToggleTheme = () => {
        setTheme((prev) => (prev === "light" ? "dark" : "light"));
    };

    return (<ThemeContext.Provider
        value={{
            theme, onToggleTheme: handleToggleTheme,
        }}
    >
        <div style={{padding: 20, fontFamily: "sans-serif"}}>
            <h1>Context Example</h1>

            <p style={{color: "#888", marginBottom: 16}}>
                theme и onToggleTheme больше не пробрасываются через все уровни
            </p>

            <Page/>
        </div>
    </ThemeContext.Provider>);
};