const { v4: uuidv4 } = require('uuid');
const RecipeRepository = require('../repositories/RecipeRepository');
const IngredientRepository = require('../repositories/IngredientRepository');

class RecipeService {
  async createRecipe(recipeData) {
    const { name, instructions, dietTags, ingredients } = recipeData;
    
    const recipeId = uuidv4();
    const recipe = {
      id: recipeId,
      name,
      instructions,
      dietTags: dietTags || []
    };

    await RecipeRepository.create(recipe);

    if (ingredients && ingredients.length > 0) {
      const ingredientRecords = ingredients.map(ing => ({
        id: uuidv4(),
        recipeId,
        name: ing.name,
        quantity: ing.quantity,
        unit: ing.unit || ''
      }));

      await IngredientRepository.createBatch(ingredientRecords);
    }

    return this.getRecipeById(recipeId);
  }

  async getRecipeById(id) {
    const recipe = await RecipeRepository.findById(id);
    if (!recipe) {
      return null;
    }

    const ingredients = await IngredientRepository.findByRecipeId(id);
    return {
      ...recipe,
      ingredients
    };
  }

  async searchRecipes(filters) {
    const recipes = await RecipeRepository.findAll(filters);
    
    const recipesWithIngredients = await Promise.all(
      recipes.map(async (recipe) => {
        const ingredients = await IngredientRepository.findByRecipeId(recipe.id);
        return {
          ...recipe,
          ingredients
        };
      })
    );

    return recipesWithIngredients;
  }

  async updateRecipe(id, recipeData) {
    const existingRecipe = await RecipeRepository.findById(id);
    if (!existingRecipe) {
      return null;
    }

    const { name, instructions, dietTags, ingredients } = recipeData;
    
    const updatedRecipe = await RecipeRepository.update(id, {
      name,
      instructions,
      dietTags: dietTags || []
    });

    if (ingredients) {
      await IngredientRepository.deleteByRecipeId(id);

      if (ingredients.length > 0) {
        const ingredientRecords = ingredients.map(ing => ({
          id: uuidv4(),
          recipeId: id,
          name: ing.name,
          quantity: ing.quantity,
          unit: ing.unit || ''
        }));

        await IngredientRepository.createBatch(ingredientRecords);
      }
    }

    return this.getRecipeById(id);
  }

  async deleteRecipe(id) {
    const deleted = await RecipeRepository.delete(id);
    return deleted;
  }
}

module.exports = new RecipeService();
