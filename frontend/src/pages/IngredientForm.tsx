import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { MasterIngredient } from "../types";

const LOCAL_STORAGE_KEY = "custom_ingredients";

const getCustomIngredients = (): MasterIngredient[] => {
  const str = localStorage.getItem(LOCAL_STORAGE_KEY);
  return str ? JSON.parse(str) : [];
};

const saveCustomIngredients = (ingredients: MasterIngredient[]) => {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(ingredients));
};

export default function IngredientForm() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEditMode = !!id;

  const [name, setName] = useState("");
  const [unit, setUnit] = useState("");
  const [icon, setIcon] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (isEditMode && id) {
      const customs = getCustomIngredients();
      const ingredient = customs.find((ing) => ing.id === id);
      if (ingredient) {
        setName(ingredient.name);
        setUnit(ingredient.unit);
        setIcon(ingredient.icon);
      } else {
        setError("Ingredient not found");
      }
    }
  }, [id, isEditMode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!name || !unit) {
      setError(t("ingredients.validation.name_required"));
      return;
    }

    const customs = getCustomIngredients();

    // Check for duplicates
    const duplicate = customs.some(
      (ing) => ing.name.toLowerCase() === name.toLowerCase() && ing.id !== id,
    );
    if (duplicate) {
      setError(t("ingredients.validation.no_duplicates"));
      return;
    }

    if (isEditMode && id) {
      // Update
      const updated = customs.map((ing) =>
        ing.id === id ? { ...ing, name, unit, icon } : ing,
      );
      saveCustomIngredients(updated);
      setSuccess(t("ingredients.success.updated"));
    } else {
      // Create
      const newIngredient: MasterIngredient = {
        id: `custom-${Date.now()}`,
        name,
        unit,
        icon: icon || "🍽️",
        createdAt: new Date().toISOString(),
      };
      saveCustomIngredients([...customs, newIngredient]);
      setSuccess(t("ingredients.success.created"));
    }

    setTimeout(() => {
      navigate("/ingredients");
    }, 1000);
  };

  return (
    <div className="container">
      <h1>
        {isEditMode
          ? t("ingredients.edit_ingredient")
          : t("ingredients.create_new")}
      </h1>

      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>{t("ingredients.fields.name")} *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t("ingredients.fields.name_placeholder")}
              required
            />
          </div>

          <div className="form-group">
            <label>{t("ingredients.fields.unit")} *</label>
            <input
              type="text"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              placeholder={t("ingredients.fields.unit_placeholder")}
              required
            />
          </div>

          <div className="form-group">
            <label>{t("ingredients.fields.icon")}</label>
            <input
              type="text"
              value={icon}
              onChange={(e) => setIcon(e.target.value)}
              placeholder={t("ingredients.fields.icon_placeholder")}
            />
            {icon && (
              <div style={{ marginTop: "0.5rem", fontSize: "2rem" }}>
                {icon}
              </div>
            )}
          </div>

          <div style={{ display: "flex", gap: "1rem" }}>
            <button type="submit">
              {isEditMode ? t("common.update") : t("common.create")}
            </button>
            <button
              type="button"
              onClick={() => navigate("/ingredients")}
              style={{ backgroundColor: "#6c757d" }}
            >
              {t("common.cancel")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
