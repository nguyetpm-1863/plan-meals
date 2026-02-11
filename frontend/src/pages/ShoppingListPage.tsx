import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ShoppingListItem, MealGroup } from "../types";
import { enhancedApi } from "../services/recipeAdapter";
import { MEAL_GROUPS } from "../constants/data";

export default function ShoppingListPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [shoppingList, setShoppingList] = useState<ShoppingListItem[]>([]);
  const [selectedGroup, setSelectedGroup] = useState<MealGroup>(MEAL_GROUPS[0]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (id) {
      loadShoppingList(id, selectedGroup.id);
    }
  }, [id, selectedGroup]);

  const loadShoppingList = async (mealPlanId: string, mealGroupId: string) => {
    try {
      setLoading(true);
      const data = await enhancedApi.getShoppingList(mealPlanId, mealGroupId);
      setShoppingList(data);
    } catch (err) {
      setError("Failed to load shopping list");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const togglePurchased = (index: number) => {
    const updated = [...shoppingList];
    updated[index] = {
      ...updated[index],
      isPurchased: !updated[index].isPurchased,
    };
    setShoppingList(updated);
  };

  const purchasedCount = shoppingList.filter((item) => item.isPurchased).length;
  const totalCount = shoppingList.length;
  const progress = totalCount > 0 ? (purchasedCount / totalCount) * 100 : 0;

  if (loading) return <div className="loading">Loading shopping list...</div>;

  return (
    <div className="container">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "1.5rem",
        }}
      >
        <h1>🛒 Shopping List</h1>
        <button
          onClick={() => navigate("/meal-plans")}
          style={{ backgroundColor: "#6c757d" }}
        >
          ← Back to Meal Plans
        </button>
      </div>

      {error && <div className="error">{error}</div>}

      {/* Meal Group Selector */}
      <div className="card" style={{ marginBottom: "1.5rem" }}>
        <label
          style={{ display: "block", marginBottom: "0.5rem", fontWeight: 500 }}
        >
          Meal Group (adjusts quantities):
        </label>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          {MEAL_GROUPS.map((group) => (
            <button
              key={group.id}
              onClick={() => setSelectedGroup(group)}
              style={{
                backgroundColor:
                  selectedGroup.id === group.id ? "#007bff" : "#f0f0f0",
                color: selectedGroup.id === group.id ? "white" : "#333",
                border: "none",
                padding: "0.5rem 1rem",
                borderRadius: "4px",
                cursor: "pointer",
                fontWeight: 500,
              }}
            >
              {group.name} (×{group.multiplier})
            </button>
          ))}
        </div>
      </div>

      {/* Progress Bar */}
      {totalCount > 0 && (
        <div className="card" style={{ marginBottom: "1.5rem" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "0.5rem",
            }}
          >
            <span style={{ fontWeight: 500 }}>Progress:</span>
            <span>
              {purchasedCount} / {totalCount} items
            </span>
          </div>
          <div
            style={{
              width: "100%",
              height: "8px",
              backgroundColor: "#e0e0e0",
              borderRadius: "4px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${progress}%`,
                height: "100%",
                backgroundColor: "#4CAF50",
                transition: "width 0.3s ease",
              }}
            />
          </div>
        </div>
      )}

      {/* Shopping List */}
      {shoppingList.length === 0 ? (
        <div className="card">No ingredients in this meal plan</div>
      ) : (
        <div className="card">
          <h2 style={{ marginBottom: "1rem" }}>Items to Buy</h2>
          <div style={{ display: "grid", gap: "0.75rem" }}>
            {shoppingList.map((item, index) => (
              <label
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "0.75rem",
                  backgroundColor: item.isPurchased ? "#f0f0f0" : "white",
                  border: "1px solid #ddd",
                  borderRadius: "4px",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  textDecoration: item.isPurchased ? "line-through" : "none",
                  opacity: item.isPurchased ? 0.6 : 1,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = item.isPurchased
                    ? "#f0f0f0"
                    : "#f8f9fa";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = item.isPurchased
                    ? "#f0f0f0"
                    : "white";
                }}
              >
                <input
                  type="checkbox"
                  checked={item.isPurchased}
                  onChange={() => togglePurchased(index)}
                  style={{
                    width: "20px",
                    height: "20px",
                    marginRight: "1rem",
                    cursor: "pointer",
                  }}
                />
                <span style={{ fontSize: "2rem", marginRight: "0.75rem" }}>
                  {item.ingredientIcon}
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 500, fontSize: "1rem" }}>
                    {item.ingredientName}
                  </div>
                  <div style={{ fontSize: "0.875rem", color: "#666" }}>
                    {item.quantity.toFixed(1)} {item.unit}
                  </div>
                </div>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Summary */}
      {totalCount > 0 && (
        <div
          className="card"
          style={{ marginTop: "1rem", backgroundColor: "#f8f9fa" }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <strong>Total Unique Ingredients:</strong> {totalCount}
            </div>
            {purchasedCount === totalCount && (
              <div
                style={{
                  color: "#4CAF50",
                  fontWeight: "bold",
                  fontSize: "1.25rem",
                }}
              >
                ✓ Shopping Complete!
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
