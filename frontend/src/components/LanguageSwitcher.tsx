import { useTranslation } from "react-i18next";

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
      <button
        onClick={() => changeLanguage("en")}
        style={{
          backgroundColor: i18n.language === "en" ? "#007bff" : "#6c757d",
          padding: "0.5rem 1rem",
          fontSize: "0.875rem",
          fontWeight: i18n.language === "en" ? 600 : 400,
        }}
      >
        EN
      </button>
      <button
        onClick={() => changeLanguage("vi")}
        style={{
          backgroundColor: i18n.language === "vi" ? "#007bff" : "#6c757d",
          padding: "0.5rem 1rem",
          fontSize: "0.875rem",
          fontWeight: i18n.language === "vi" ? 600 : 400,
        }}
      >
        VI
      </button>
    </div>
  );
}
