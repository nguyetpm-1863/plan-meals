import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { enhancedApi } from "../services/recipeAdapter";
import { Recipe, MealPlanItem } from "../types";
import { MEAL_GROUPS } from "../constants/data";

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function MealPlanForm() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [weekStartDate, setWeekStartDate] = useState("");
  const [selectedMealGroup, setSelectedMealGroup] = useState(MEAL_GROUPS[0].id);
  const [selectedRecipes, setSelectedRecipes] = useState<{
    [key: number]: string[];
  }>({
    1: [],
    2: [],
    3: [],
    4: [],
    5: [],
    6: [],
    7: [],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    loadRecipes();
  }, []);

  const loadRecipes = async () => {
    try {
      const data = await enhancedApi.getRecipes();
      setRecipes(data);
    } catch (err) {
      setError(t("errors.failed_to_load"));
      console.error(err);
    }
  };

  const handleAddRecipeToDay = (dayOfWeek: number, recipeId: string) => {
    if (!recipeId) return;

    // Check for duplicates within the week
    const allSelected = Object.values(selectedRecipes).flat();
    if (allSelected.includes(recipeId)) {
      alert(t("meal_plans.validation.duplicate_recipe"));
      return;
    }

    setSelectedRecipes({
      ...selectedRecipes,
      [dayOfWeek]: [...selectedRecipes[dayOfWeek], recipeId],
    });
  };

  const handleRemoveRecipeFromDay = (dayOfWeek: number, index: number) => {
    setSelectedRecipes({
      ...selectedRecipes,
      [dayOfWeek]: selectedRecipes[dayOfWeek].filter((_, i) => i !== index),
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Validate
    if (!weekStartDate) {
      setError(t("meal_plans.validation.date_required"));
      return;
    }

    // Check if it's Monday
    const date = new Date(weekStartDate);
    if (date.getDay() !== 1) {
      setError(t("meal_plans.validation.must_be_monday"));
      return;
    }

    const items: MealPlanItem[] = [];
    Object.entries(selectedRecipes).forEach(([day, recipeIds]) => {
      recipeIds.forEach((recipeId) => {
        items.push({
          dayOfWeek: parseInt(day),
          recipeId,
        });
      });
    });

    if (items.length === 0) {
      setError(t("meal_plans.validation.at_least_one_recipe"));
      return;
    }

    try {
      setLoading(true);
      await enhancedApi.createMealPlan({
        weekStartDate,
        items,
      });
      setSuccess(t("meal_plans.success.created"));
      setTimeout(() => {
        navigate("/meal-plans");
      }, 1000);
    } catch (err) {
      setError(t("errors.failed_to_save"));
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getRecipeTitle = (recipeId: string) => {
    const recipe = recipes.find((r) => r.id === recipeId);
    return recipe ? recipe.title : "Unknown Recipe";
  };

  return (
    <div className="container">
      <h1>🗓️ {t("meal_plans.create_new")}</h1>

      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>
              {t("meal_plans.fields.week_start_date")} *{" "}
              <span style={{ fontSize: "0.875rem", color: "#666" }}>
                {t("meal_plans.fields.week_start_date_note")}
              </span>
            </label>
            <input
              type="date"
              value={weekStartDate}
              onChange={(e) => setWeekStartDate(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>{t("meal_plans.fields.meal_group")}</label>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
                gap: "0.5rem",
              }}
            >
              {MEAL_GROUPS.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setSelectedMealGroup(group.id)}
                  style={{
                    backgroundColor:
                      selectedMealGroup === group.id ? "#007bff" : "#6c757d",
                    padding: "0.75rem",
                    fontSize: "0.875rem",
                  }}
                >
                  {group.name} ({group.multiplier}x)
                </button>
              ))}
            </div>
          </div>

          <hr style={{ margin: "2rem 0" }} />

          {DAYS.map((day, index) => {
            const dayOfWeek = index + 1;
            return (
              <div key={dayOfWeek} className="form-group">
                <label style={{ fontWeight: 600, fontSize: "1.1rem" }}>
                  {t(`meal_plans.days.${day.toLowerCase()}`)}
                </label>
                {selectedRecipes[dayOfWeek].map((recipeId, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      gap: "0.5rem",
                      marginBottom: "0.5rem",
                      alignItems: "center",
                    }}
                  >
                    <span
                      style={{
                        flex: 1,
                        padding: "0.5rem",
                        background: "#f0f0f0",
                        borderRadius: "4px",
                      }}
                    >
                      {getRecipeTitle(recipeId)}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveRecipeFromDay(dayOfWeek, idx)}
                      style={{
                        backgroundColor: "#dc3545",
                        padding: "0.5rem 1rem",
                      }}
                    >
                      {t("common.remove")}
                    </button>
                  </div>
                ))}
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <select
                    id={`recipe-${dayOfWeek}`}
                    style={{ flex: 1 }}
                    defaultValue=""
                  >
                    <option value="">
                      {t("ingredients.select_ingredient")}
                    </option>
                    {recipes.map((recipe) => (
                      <option key={recipe.id} value={recipe.id}>
                        {recipe.title}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => {
                      const select = document.getElementById(
                        `recipe-${dayOfWeek}`,
                      ) as HTMLSelectElement;
                      handleAddRecipeToDay(dayOfWeek, select.value);
                      select.value = "";
                    }}
                    style={{ backgroundColor: "#28a745" }}
                  >
                    {t("common.add")}
                  </button>
                </div>
              </div>
            );
          })}

          <div style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
            <button type="submit" disabled={loading}>
              {loading ? t("common.loading") : t("common.create")}
            </button>
            <button
              type="button"
              onClick={() => navigate("/meal-plans")}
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
