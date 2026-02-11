import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { MasterIngredient } from "../types";
import { MASTER_INGREDIENTS, getAllIngredients } from "../constants/data";

// LOCAL STORAGE KEY for custom ingredients
const LOCAL_STORAGE_KEY = "custom_ingredients";

// Save custom ingredients
const saveCustomIngredients = (ingredients: MasterIngredient[]) => {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(ingredients));
};

// Delete ingredient (only custom ones)
const deleteIngredient = (id: string): boolean => {
  const customStr = localStorage.getItem(LOCAL_STORAGE_KEY);
  const custom: MasterIngredient[] = customStr ? JSON.parse(customStr) : [];
  const filtered = custom.filter((ing) => ing.id !== id);

  if (filtered.length === custom.length) {
    // Trying to delete a predefined ingredient
    return false;
  }

  saveCustomIngredients(filtered);
  return true;
};

export default function IngredientList() {
  const { t } = useTranslation();
  const [ingredients, setIngredients] = useState<MasterIngredient[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    loadIngredients();
  }, []);

  const loadIngredients = () => {
    const all = getAllIngredients();
    setIngredients(all);
  };

  const handleDelete = (id: string) => {
    if (!confirm(t("ingredients.delete_confirm"))) return;

    const success = deleteIngredient(id);
    if (!success) {
      alert("Cannot delete predefined ingredients");
      return;
    }

    loadIngredients();
  };

  const filteredIngredients = searchTerm
    ? ingredients.filter((ing) =>
        ing.name.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    : ingredients;

  const isPredefined = (id: string) => {
    return MASTER_INGREDIENTS.some((ing) => ing.id === id);
  };

  return (
    <div className="container">
      <h1>{t("ingredients.title")}</h1>

      <div className="card" style={{ marginBottom: "2rem" }}>
        <div className="form-group">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={t("ingredients.search_placeholder")}
            style={{ marginBottom: 0 }}
          />
        </div>
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <Link to="/ingredients/new">
          <button>➕ {t("ingredients.create_new")}</button>
        </Link>
      </div>

      {filteredIngredients.length === 0 ? (
        <div className="card">{t("ingredients.no_ingredients")}</div>
      ) : (
        <div style={{ display: "grid", gap: "0.5rem" }}>
          {filteredIngredients.map((ingredient) => (
            <div
              key={ingredient.id}
              className="card"
              style={{
                padding: "1rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "1rem" }}
              >
                <span style={{ fontSize: "2rem" }}>{ingredient.icon}</span>
                <div>
                  <strong>{ingredient.name}</strong>
                  <div style={{ fontSize: "0.875rem", color: "#666" }}>
                    {t("ingredients.fields.unit")}: {ingredient.unit}
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", gap: "0.5rem" }}>
                {!isPredefined(ingredient.id) && (
                  <>
                    <Link to={`/ingredients/${ingredient.id}`}>
                      <button style={{ padding: "0.25rem 0.75rem" }}>
                        ✏️ {t("common.edit")}
                      </button>
                    </Link>
                    <button
                      onClick={() => handleDelete(ingredient.id)}
                      style={{
                        backgroundColor: "#dc3545",
                        padding: "0.25rem 0.75rem",
                      }}
                    >
                      🗑️ {t("common.delete")}
                    </button>
                  </>
                )}
                {isPredefined(ingredient.id) && (
                  <span
                    style={{
                      fontSize: "0.75rem",
                      color: "#6c757d",
                      fontStyle: "italic",
                    }}
                  >
                    (Predefined)
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
