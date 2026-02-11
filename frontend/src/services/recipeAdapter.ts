import { Recipe, RecipeIngredient, MealPlan, ShoppingListItem } from "../types";
import {
  getIngredientById,
  getMealGroupById,
  MASTER_INGREDIENTS,
} from "../constants/data";
import { api } from "./api";

// Adapter to convert frontend Recipe to backend format
export function recipeToBackend(recipe: Partial<Recipe>): any {
  const backendIngredients =
    recipe.ingredients?.map((ing: RecipeIngredient) => {
      const masterIng = getIngredientById(ing.ingredientId);
      return {
        name: masterIng?.name || ing.name || "",
        quantity: ing.quantity,
        unit: masterIng?.unit || ing.unit || "",
      };
    }) || [];

  return {
    name: recipe.title || recipe.name || "",
    instructions: recipe.preparation || recipe.instructions || "",
    dietTags: recipe.tags || recipe.dietTags || [],
    ingredients: backendIngredients,
  };
}

// Adapter to convert backend Recipe to frontend format
export function recipeFromBackend(backendRecipe: any): Recipe {
  // Try to match backend ingredients with master ingredients
  const frontendIngredients: RecipeIngredient[] =
    backendRecipe.ingredients?.map((ing: any) => {
      const masterIng = MASTER_INGREDIENTS.find(
        (m) => m.name.toLowerCase() === ing.name.toLowerCase(),
      );

      if (masterIng) {
        return {
          id: ing.id,
          ingredientId: masterIng.id,
          quantity: ing.quantity,
          name: masterIng.name,
          unit: masterIng.unit,
          icon: masterIng.icon,
        };
      } else {
        // Fallback for ingredients not in master list
        return {
          id: ing.id,
          ingredientId: `temp-${ing.name}`,
          quantity: ing.quantity,
          name: ing.name,
          unit: ing.unit || "",
          icon: "📦",
        };
      }
    }) || [];

  return {
    id: backendRecipe.id,
    title: backendRecipe.name,
    description: backendRecipe.description || "",
    preparation: backendRecipe.instructions || "",
    cookingMethod: "",
    tags: backendRecipe.dietTags || [],
    ingredients: frontendIngredients,
    createdAt: backendRecipe.createdAt,
    // Keep legacy fields for compatibility
    name: backendRecipe.name,
    instructions: backendRecipe.instructions,
    dietTags: backendRecipe.dietTags,
  };
}

// Generate shopping list with meal group multiplier
export function generateShoppingList(
  recipes: Recipe[],
  multiplier: number = 1,
): ShoppingListItem[] {
  const ingredientMap = new Map<string, ShoppingListItem>();

  recipes.forEach((recipe) => {
    recipe.ingredients.forEach((ing) => {
      const masterIng = getIngredientById(ing.ingredientId);
      if (!masterIng) return;

      const key = `${ing.ingredientId}-${masterIng.unit}`;
      const scaledQuantity = ing.quantity * multiplier;

      if (ingredientMap.has(key)) {
        const existing = ingredientMap.get(key)!;
        existing.quantity += scaledQuantity;
      } else {
        ingredientMap.set(key, {
          ingredientId: ing.ingredientId,
          ingredientName: masterIng.name,
          ingredientIcon: masterIng.icon,
          quantity: scaledQuantity,
          unit: masterIng.unit,
          isPurchased: false,
        });
      }
    });
  });

  return Array.from(ingredientMap.values());
}

// Enhanced API service with adapters
export const enhancedApi = {
  // Recipe operations with adapter
  async createRecipe(recipe: Partial<Recipe>) {
    const backendData = recipeToBackend(recipe);
    const result = await api.createRecipe(backendData);
    return recipeFromBackend(result);
  },

  async getRecipes(params?: {
    search?: string;
    ingredient?: string;
    tag?: string;
  }) {
    const backendParams = params
      ? {
          search: params.search,
          ingredient: params.ingredient,
          dietTag: params.tag,
        }
      : undefined;

    const results: any[] = (await api.getRecipes(backendParams)) as any;
    return results.map(recipeFromBackend);
  },

  async getRecipe(id: string) {
    const result = await api.getRecipe(id);
    return recipeFromBackend(result);
  },

  async updateRecipe(id: string, recipe: Partial<Recipe>) {
    const backendData = recipeToBackend(recipe);
    const result = await api.updateRecipe(id, backendData);
    return recipeFromBackend(result);
  },

  async deleteRecipe(id: string) {
    return api.deleteRecipe(id);
  },

  // Meal plan operations
  async createMealPlan(mealPlan: Partial<MealPlan>) {
    return api.createMealPlan({
      weekStartDate: mealPlan.weekStartDate,
      items: mealPlan.items,
    });
  },

  async getMealPlans() {
    return api.getMealPlans();
  },

  async getMealPlan(id: string) {
    return api.getMealPlan(id);
  },

  async deleteMealPlan(id: string) {
    return api.deleteMealPlan(id);
  },

  // Shopping list with meal group support
  async getShoppingList(
    mealPlanId: string,
    mealGroupId?: string,
  ): Promise<ShoppingListItem[]> {
    const mealPlan: any = await api.getMealPlan(mealPlanId);
    const mealGroup = mealGroupId
      ? getMealGroupById(mealGroupId)
      : getMealGroupById("single");
    const multiplier = mealGroup?.multiplier || 1;

    // Get all recipes from the meal plan
    const recipePromises = mealPlan.items.map((item: any) =>
      this.getRecipe(item.recipeId),
    );
    const recipes = await Promise.all(recipePromises);

    return generateShoppingList(recipes, multiplier);
  },
};
