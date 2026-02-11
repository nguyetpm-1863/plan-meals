import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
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

export default function MealPlanDetail() {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [mealPlan, setMealPlan] = useState<MealPlan | null>(null);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [selectedMealGroup, setSelectedMealGroup] = useState(MEAL_GROUPS[0].id);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadData();
  }, [id]);

  const loadData = async () => {
    if (!id) return;

    try {
      setLoading(true);
      const [mealPlanData, recipesData] = await Promise.all([
        enhancedApi.getMealPlan(id),
        enhancedApi.getRecipes(),
      ]);
      setMealPlan(mealPlanData as MealPlan);
      setRecipes(recipesData);
    } catch (err) {
      setError(t("errors.failed_to_load"));
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getRecipe = (recipeId: string) => {
    return recipes.find((r) => r.id === recipeId);
  };

  const handleDelete = async () => {
    if (!id || !confirm(t("meal_plans.delete_confirm"))) return;

    try {
      await enhancedApi.deleteMealPlan(id);
      navigate("/meal-plans");
    } catch (err) {
      setError(t("errors.failed_to_delete"));
      console.error(err);
    }
  };

  const handleGenerateShoppingList = () => {
    navigate(`/meal-plans/${id}/shopping-list`, {
      state: { mealGroupId: selectedMealGroup },
    });
  };

  if (loading) return <div className="loading">{t("common.loading")}</div>;
  if (!mealPlan)
    return <div className="error">{t("errors.failed_to_load")}</div>;

  return (
    <div className="container">
      <div style={{ marginBottom: "1rem" }}>
        <Link to="/meal-plans">
          <button style={{ backgroundColor: "#6c757d" }}>
            ← {t("common.back")}
          </button>
        </Link>
      </div>

      <h1>
        🗓️ {t("meal_plans.week_of")} {mealPlan.weekStartDate}
      </h1>

      {error && <div className="error">{error}</div>}

      {/* Action Buttons */}
      <div style={{ display: "flex", gap: "1rem", marginBottom: "2rem" }}>
        <button onClick={handleDelete} style={{ backgroundColor: "#dc3545" }}>
          🗑️ {t("common.delete")}
        </button>
      </div>

      {/* Meal Plan Details */}
      <div className="card" style={{ marginBottom: "2rem" }}>
        <h2>📅 {t("meal_plans.meal_plan_detail")}</h2>
        {DAYS.map((day, index) => {
          const dayOfWeek = index + 1;
          const dayItems = mealPlan.items.filter(
            (item) => item.dayOfWeek === dayOfWeek,
          );

          return (
            <div
              key={dayOfWeek}
              style={{
                marginBottom: "1rem",
                padding: "1rem",
                backgroundColor:
                  dayItems.length > 0 ? "#f8f9fa" : "transparent",
                borderRadius: "8px",
              }}
            >
              <strong style={{ fontSize: "1.1rem" }}>{day}:</strong>
              {dayItems.length === 0 ? (
                <span style={{ marginLeft: "0.5rem", color: "#999" }}>
                  {t("meal_plans.no_meal_plans")}
                </span>
              ) : (
                <div style={{ marginTop: "0.5rem" }}>
                  {dayItems.map((item, idx) => {
                    const recipe = getRecipe(item.recipeId);
                    return (
                      <div
                        key={idx}
                        style={{
                          marginLeft: "1rem",
                          marginBottom: "0.5rem",
                        }}
                      >
                        <Link
                          to={`/recipes/${item.recipeId}`}
                          style={{
                            textDecoration: "none",
                            color: "#007bff",
                            fontWeight: 500,
                          }}
                        >
                          🍳 {recipe?.title || "Unknown Recipe"}
                        </Link>
                        {recipe?.description && (
                          <div
                            style={{
                              fontSize: "0.875rem",
                              color: "#666",
                              marginTop: "0.25rem",
                            }}
                          >
                            {recipe.description}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Meal Group Selector */}
      <div className="card" style={{ marginBottom: "2rem" }}>
        <h3>{t("meal_plans.select_group_for_shopping")}</h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: "0.75rem",
            marginBottom: "1rem",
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
                padding: "1rem",
                cursor: "pointer",
                border:
                  selectedMealGroup === group.id ? "2px solid #0056b3" : "none",
                borderRadius: "8px",
              }}
            >
              <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>
                {group.id === "single" && "👤"}
                {group.id === "couple" && "👫"}
                {group.id === "family" && "👨\u200d👩\u200d👧\u200d👦"}
                {group.id === "baby" && "👶"}
              </div>
              <div style={{ fontWeight: 500 }}>{group.name}</div>
              <div style={{ fontSize: "0.75rem", opacity: 0.9 }}>
                {group.multiplier}x {t("meal_plans.meal_groups.servings")}
              </div>
            </button>
          ))}
        </div>

        <button
          onClick={handleGenerateShoppingList}
          style={{ backgroundColor: "#28a745", width: "100%" }}
        >
          🛒 {t("meal_plans.generate_shopping_list")}
        </button>
      </div>
    </div>
  );
}
