import { createContext, useState, useEffect } from "react";

export const SettingsContext = createContext();

const defaultSettings = {
  theme: "light",
  language: "en",
};

export const SettingsProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");
  const [language, setLanguage] = useState("en");

  // 1️⃣ Load from localStorage when app starts
  useEffect(() => {
    const savedSettings = localStorage.getItem("app-settings");
    if (savedSettings) {
      const parsed = JSON.parse(savedSettings);
      setTheme(parsed.theme);
      setLanguage(parsed.language);
    }
  }, []);

  // 2️⃣ Save to localStorage when settings change
  useEffect(() => {
    localStorage.setItem(
      "app-settings",
      JSON.stringify({ theme, language })
    );
  }, [theme, language]);

  const resetSettings = () => {
    setTheme(defaultSettings.theme);
    setLanguage(defaultSettings.language);
  };

  return (
    <SettingsContext.Provider
      value={{
        theme,
        language,
        setTheme,
        setLanguage,
        resetSettings,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
};
