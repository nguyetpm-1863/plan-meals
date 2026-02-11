import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { enhancedApi } from "../services/recipeAdapter";
import { MealPlan, Recipe } from "../types";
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

export default function MealPlanList() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [mealPlans, setMealPlans] = useState<MealPlan[]>([]);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [mealPlansData, recipesData] = await Promise.all([
        enhancedApi.getMealPlans(),
        enhancedApi.getRecipes(),
      ]);
      setMealPlans(mealPlansData as MealPlan[]);
      setRecipes(recipesData);
    } catch (err) {
      setError(t("errors.failed_to_load"));
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm(t("meal_plans.delete_confirm"))) return;

    try {
      await enhancedApi.deleteMealPlan(id);
      setMealPlans(mealPlans.filter((mp) => mp.id !== id));
    } catch (err) {
      setError(t("errors.failed_to_delete"));
      console.error(err);
    }
  };

  const getMealGroupName = (_items: any[]) => {
    // For now, meal plans don't store group ID, so we show default
    return MEAL_GROUPS[0].name;
  };

  const getRecipeTitle = (recipeId: string) => {
    const recipe = recipes.find((r) => r.id === recipeId);
    return recipe ? recipe.title : "Unknown Recipe";
  };

  const getRecipesCount = (plan: MealPlan) => {
    return new Set(plan.items.map((item) => item.recipeId)).size;
  };

  if (loading) return <div className="loading">{t("common.loading")}</div>;

  return (
    <div className="container">
      <h1>🗓️ {t("meal_plans.title")}</h1>

      {error && <div className="error">{error}</div>}

      <div style={{ marginBottom: "2rem" }}>
        <Link to="/meal-plans/new">
          <button>➕ {t("meal_plans.create_new")}</button>
        </Link>
      </div>

      {mealPlans.length === 0 ? (
        <div className="card">{t("meal_plans.no_meal_plans")}</div>
      ) : (
        <div style={{ display: "grid", gap: "1rem" }}>
          {mealPlans.map((plan) => (
            <div
              key={plan.id}
              className="card"
              style={{ borderLeft: "4px solid #28a745" }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "start",
                  marginBottom: "1rem",
                }}
              >
                <div>
                  <h3 style={{ margin: 0 }}>
                    {t("meal_plans.week_of")} {plan.weekStartDate}
                  </h3>
                  <div
                    style={{
                      fontSize: "0.875rem",
                      color: "#666",
                      marginTop: "0.25rem",
                    }}
                  >
                    {getMealGroupName(plan.items)} • {getRecipesCount(plan)}{" "}
                    {t("meal_plans.recipes_this_week")}
                  </div>
                </div>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <button
                    onClick={() => navigate(`/meal-plans/${plan.id}`)}
                    style={{ padding: "0.25rem 0.75rem" }}
                  >
                    👁️ {t("common.view")}
                  </button>
                  <button
                    onClick={() => handleDelete(plan.id)}
                    style={{
                      backgroundColor: "#dc3545",
                      padding: "0.25rem 0.75rem",
                    }}
                  >
                    🗑️ {t("common.delete")}
                  </button>
                </div>
              </div>

              {/* Preview of days */}
              <div style={{ fontSize: "0.875rem" }}>
                {DAYS.map((day, index) => {
                  const dayOfWeek = index + 1;
                  const dayItems = plan.items.filter(
                    (item) => item.dayOfWeek === dayOfWeek,
                  );
                  if (dayItems.length === 0) return null;
                  return (
                    <div key={dayOfWeek} style={{ marginBottom: "0.25rem" }}>
                      <strong>{day}:</strong>{" "}
                      {dayItems.map((item, idx) => (
                        <span key={idx}>
                          {getRecipeTitle(item.recipeId)}
                          {idx < dayItems.length - 1 ? ", " : ""}
                        </span>
                      ))}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
