import { useContext } from "react";
import { SettingsContext } from "../context/SettingsContext";

function PreviewCard() {
  const { theme, language } = useContext(SettingsContext);

  const message =
    language === "en"
      ? "This is your preference preview."
      : "นี่คือหน้าตัวอย่างการตั้งค่า";

  const cardStyle = {
    padding: "20px",
    borderRadius: "8px",
    backgroundColor: theme === "light" ? "#f2f2f2" : "#333",
    color: theme === "light" ? "#000" : "#fff",
  };

  return (
    <div style={cardStyle}>
      <p>Current Theme: {theme}</p>
      <p>Current Language: {language}</p>
      <p>{message}</p>
    </div>
  );
}

export default PreviewCard;
