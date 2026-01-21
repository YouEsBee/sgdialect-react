import { useState } from "react";
import { SettingsContext } from "./SettingsContext";

export const SettingsProvider = ({children}) => {
    const [settings, setSettings] = useState({
        dialect: "Hokkien",
        lang: "EN",
    });

    return (
        <SettingsContext.Provider value={{...settings, setSettings}}>
            {children}
        </SettingsContext.Provider>
    );
};

