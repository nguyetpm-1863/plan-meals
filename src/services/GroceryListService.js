const MealPlanItemRepository = require('../repositories/MealPlanItemRepository');
const IngredientRepository = require('../repositories/IngredientRepository');

class GroceryListService {
  async generateGroceryList(mealPlanId) {
    const recipeIds = await MealPlanItemRepository.findRecipeIdsByMealPlanId(mealPlanId);
    
    if (recipeIds.length === 0) {
      return [];
    }

    const allIngredients = [];
    for (const recipeId of recipeIds) {
      const ingredients = await IngredientRepository.findByRecipeId(recipeId);
      allIngredients.push(...ingredients);
    }

    const mergedIngredients = this._mergeIngredients(allIngredients);
    
    return mergedIngredients;
  }

  _mergeIngredients(ingredients) {
    const ingredientMap = new Map();

    for (const ingredient of ingredients) {
      const key = `${ingredient.name.toLowerCase()}|${ingredient.unit.toLowerCase()}`;
      
      if (ingredientMap.has(key)) {
        const existing = ingredientMap.get(key);
        existing.quantity += ingredient.quantity;
      } else {
        ingredientMap.set(key, {
          name: ingredient.name,
          quantity: ingredient.quantity,
          unit: ingredient.unit
        });
      }
    }

    return Array.from(ingredientMap.values());
  }
}

module.exports = new GroceryListService();
