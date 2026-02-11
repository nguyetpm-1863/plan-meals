import { MasterIngredient, MealGroup } from "../types";

// Predefined Master Ingredients
export const MASTER_INGREDIENTS: MasterIngredient[] = [
  { id: "1", name: "Chicken Breast", unit: "g", icon: "🍗" },
  { id: "2", name: "Rice", unit: "g", icon: "🍚" },
  { id: "3", name: "Tomato", unit: "pcs", icon: "🍅" },
  { id: "4", name: "Onion", unit: "pcs", icon: "🧅" },
  { id: "5", name: "Garlic", unit: "clove", icon: "🧄" },
  { id: "6", name: "Olive Oil", unit: "ml", icon: "🫒" },
  { id: "7", name: "Salt", unit: "tsp", icon: "🧂" },
  { id: "8", name: "Black Pepper", unit: "tsp", icon: "🌶️" },
  { id: "9", name: "Carrot", unit: "pcs", icon: "🥕" },
  { id: "10", name: "Potato", unit: "pcs", icon: "🥔" },
  { id: "11", name: "Milk", unit: "ml", icon: "🥛" },
  { id: "12", name: "Egg", unit: "pcs", icon: "🥚" },
  { id: "13", name: "Flour", unit: "g", icon: "🌾" },
  { id: "14", name: "Sugar", unit: "g", icon: "🍬" },
  { id: "15", name: "Butter", unit: "g", icon: "🧈" },
  { id: "16", name: "Cheese", unit: "g", icon: "🧀" },
  { id: "17", name: "Beef", unit: "g", icon: "🥩" },
  { id: "18", name: "Fish", unit: "g", icon: "🐟" },
  { id: "19", name: "Pasta", unit: "g", icon: "🍝" },
  { id: "20", name: "Broccoli", unit: "g", icon: "🥦" },
  { id: "21", name: "Spinach", unit: "g", icon: "🥬" },
  { id: "22", name: "Lemon", unit: "pcs", icon: "🍋" },
  { id: "23", name: "Soy Sauce", unit: "ml", icon: "🥫" },
  { id: "24", name: "Honey", unit: "ml", icon: "🍯" },
];

// Predefined Meal Groups
export const MEAL_GROUPS: MealGroup[] = [
  { id: "single", name: "Single", multiplier: 1, icon: "👤" },
  { id: "couple", name: "Couple", multiplier: 2, icon: "👫" },
  { id: "family", name: "Family", multiplier: 3, icon: "👨‍👩‍👧‍👦" },
  { id: "baby", name: "Baby", multiplier: 0.5, icon: "👶" },
];

// Recipe Tags (for chips)
export const RECIPE_TAGS = [
  { value: "vegan", label: "Vegan", color: "#4CAF50" },
  { value: "vegetarian", label: "Vegetarian", color: "#8BC34A" },
  { value: "keto", label: "Keto", color: "#FF5722" },
  { value: "low-carb", label: "Low Carb", color: "#FF9800" },
  { value: "high-protein", label: "High Protein", color: "#9C27B0" },
  { value: "baby-friendly", label: "Baby Friendly", color: "#E91E63" },
  { value: "quick", label: "Quick (< 30min)", color: "#00BCD4" },
  { value: "easy", label: "Easy", color: "#03A9F4" },
  { value: "gluten-free", label: "Gluten Free", color: "#FFC107" },
  { value: "dairy-free", label: "Dairy Free", color: "#795548" },
];

export const getIngredientById = (id: string): MasterIngredient | undefined => {
  return MASTER_INGREDIENTS.find((ing) => ing.id === id);
};

export const getMealGroupById = (id: string): MealGroup | undefined => {
  return MEAL_GROUPS.find((group) => group.id === id);
};

export const getTagColor = (tag: string): string => {
  const found = RECIPE_TAGS.find((t) => t.value === tag);
  return found ? found.color : "#757575";
};

// Get all ingredients including custom ones from localStorage
export const getAllIngredients = (): MasterIngredient[] => {
  const customStr = localStorage.getItem("custom_ingredients");
  const custom = customStr ? JSON.parse(customStr) : [];
  return [...MASTER_INGREDIENTS, ...custom];
};
