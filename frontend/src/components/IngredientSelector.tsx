import React, { useState, useEffect } from "react";
import { MasterIngredient, RecipeIngredient } from "../types";
import { getAllIngredients } from "../constants/data";

interface IngredientSelectorProps {
  selectedIngredients: RecipeIngredient[];
  onChange: (ingredients: RecipeIngredient[]) => void;
}

export const IngredientSelector: React.FC<IngredientSelectorProps> = ({
  selectedIngredients,
  onChange,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [allIngredients, setAllIngredients] = useState<MasterIngredient[]>([]);

  useEffect(() => {
    // Load all ingredients (predefined + custom)
    setAllIngredients(getAllIngredients());
  }, []);

  const filteredIngredients = allIngredients.filter(
    (ing) =>
      ing.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !selectedIngredients.some((sel) => sel.ingredientId === ing.id),
  );

  const addIngredient = (masterIng: MasterIngredient) => {
    const newIngredient: RecipeIngredient = {
      ingredientId: masterIng.id,
      quantity: 0,
      name: masterIng.name,
      unit: masterIng.unit,
      icon: masterIng.icon,
    };
    onChange([...selectedIngredients, newIngredient]);
    setSearchTerm("");
    setShowDropdown(false);
  };

  const updateQuantity = (index: number, quantity: number) => {
    const updated = [...selectedIngredients];
    updated[index] = { ...updated[index], quantity };
    onChange(updated);
  };

  const removeIngredient = (index: number) => {
    onChange(selectedIngredients.filter((_, i) => i !== index));
  };

  return (
    <div className="form-group">
      <label>Ingredients *</label>

      {/* Selected Ingredients */}
      {selectedIngredients.map((ing, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            marginBottom: "0.5rem",
            padding: "0.5rem",
            backgroundColor: "#f8f9fa",
            borderRadius: "4px",
          }}
        >
          <span style={{ fontSize: "1.5rem" }}>{ing.icon}</span>
          <span style={{ flex: 1, fontWeight: 500 }}>{ing.name}</span>
          <input
            type="number"
            placeholder="Qty"
            value={ing.quantity || ""}
            onChange={(e) =>
              updateQuantity(index, parseFloat(e.target.value) || 0)
            }
            style={{ width: "80px", marginBottom: 0 }}
            step="0.1"
            min="0"
            required
          />
          <span style={{ minWidth: "40px" }}>{ing.unit}</span>
          <button
            type="button"
            onClick={() => removeIngredient(index)}
            style={{ backgroundColor: "#dc3545", padding: "0.25rem 0.5rem" }}
          >
            Remove
          </button>
        </div>
      ))}

      {/* Add Ingredient Dropdown */}
      <div style={{ position: "relative" }}>
        <input
          type="text"
          placeholder="Search ingredients to add..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setShowDropdown(true);
          }}
          onFocus={() => setShowDropdown(true)}
          style={{ marginBottom: 0 }}
        />

        {showDropdown && searchTerm && filteredIngredients.length > 0 && (
          <div
            style={{
              position: "absolute",
              top: "100%",
              left: 0,
              right: 0,
              maxHeight: "200px",
              overflowY: "auto",
              backgroundColor: "white",
              border: "1px solid #ddd",
              borderRadius: "4px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              zIndex: 1000,
            }}
          >
            {filteredIngredients.slice(0, 10).map((ing) => (
              <div
                key={ing.id}
                onClick={() => addIngredient(ing)}
                style={{
                  padding: "0.75rem",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  borderBottom: "1px solid #eee",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#f0f0f0";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "white";
                }}
              >
                <span style={{ fontSize: "1.5rem" }}>{ing.icon}</span>
                <span style={{ flex: 1, fontWeight: 500 }}>{ing.name}</span>
                <span style={{ color: "#666", fontSize: "0.875rem" }}>
                  ({ing.unit})
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedIngredients.length === 0 && (
        <p style={{ color: "#666", fontSize: "0.875rem", marginTop: "0.5rem" }}>
          Start typing to search and add ingredients
        </p>
      )}
    </div>
  );
};
