import { useContext } from "react";
import { SettingsContext } from "../context/SettingsContext";

function SettingsPanel() {
  const {

    setTheme,
    setLanguage,
    resetSettings,
  } = useContext(SettingsContext);

  return (
    <div style={{ marginBottom: "20px" }}>
      <h2>Settings</h2>

      {/* Theme Selector */}
      <div>
        <p>Theme:</p>
        <button onClick={() => setTheme("light")}>Light</button>
        <button onClick={() => setTheme("dark")}>Dark</button>
      </div>

      {/* Language Selector */}
      <div>
        <p>Language:</p>
        <button onClick={() => setLanguage("en")}>EN</button>
        <button onClick={() => setLanguage("th")}>TH</button>
      </div>

      {/* Reset */}
      <div>
        <button onClick={resetSettings}>Reset</button>
      </div>
    </div>
  );
}

export default SettingsPanel;
