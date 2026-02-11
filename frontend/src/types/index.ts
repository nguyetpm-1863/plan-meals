// Master Ingredient (first-class entity)
export interface MasterIngredient {
  id: string;
  name: string;
  unit: string;
  icon: string; // emoji
  createdAt?: string;
}

// Recipe Ingredient (links recipe to master ingredient)
export interface RecipeIngredient {
  id?: string;
  ingredientId: string;
  quantity: number;
  // Populated from master ingredient
  name?: string;
  unit?: string;
  icon?: string;
}

// Legacy Ingredient interface (for backward compatibility)
export interface Ingredient {
  id?: string;
  recipeId?: string;
  name: string;
  quantity: number;
  unit: string;
}

// Meal Group / Profile
export interface MealGroup {
  id: string;
  name: string; // Single, Couple, Family, Baby
  multiplier: number; // 1, 2, 3, 0.5, etc.
  icon?: string; // emoji
  createdAt?: string;
}

// Recipe with enhanced fields
export interface Recipe {
  id: string;
  title: string; // renamed from 'name'
  description?: string; // new field
  preparation?: string; // renamed from 'instructions'
  cookingMethod?: string; // new field
  tags: string[]; // renamed from 'dietTags', used for visual chips
  ingredients: RecipeIngredient[]; // now uses master ingredients
  createdAt?: string;
  // Legacy support
  name?: string;
  instructions?: string;
  dietTags?: string[];
}

export interface MealPlanItem {
  id?: string;
  mealPlanId?: string;
  dayOfWeek: number;
  recipeId: string;
}

export interface MealPlan {
  id: string;
  weekStartDate: string;
  mealGroupId?: string; // new field
  items: MealPlanItem[];
  // Populated from meal group
  mealGroup?: MealGroup;
}

// Shopping List Item (with group multiplier applied)
export interface ShoppingListItem {
  ingredientId: string;
  ingredientName: string;
  ingredientIcon: string;
  quantity: number; // scaled by group multiplier
  unit: string;
  isPurchased: boolean;
}

// Legacy GroceryItem (for backward compatibility)
export interface GroceryItem {
  name: string;
  quantity: number;
  unit: string;
}
