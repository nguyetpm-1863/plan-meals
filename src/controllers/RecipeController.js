const RecipeService = require('../services/RecipeService');

class RecipeController {
  async createRecipe(req, res) {
    try {
      const recipe = await RecipeService.createRecipe(req.body);
      res.status(201).json(recipe);
    } catch (error) {
      console.error('Error creating recipe:', error);
      res.status(500).json({ error: 'Failed to create recipe' });
    }
  }

  async getRecipe(req, res) {
    try {
      const recipe = await RecipeService.getRecipeById(req.params.id);
      if (!recipe) {
        return res.status(404).json({ error: 'Recipe not found' });
      }
      res.json(recipe);
    } catch (error) {
      console.error('Error getting recipe:', error);
      res.status(500).json({ error: 'Failed to get recipe' });
    }
  }

  async searchRecipes(req, res) {
    try {
      const filters = {
        search: req.query.search,
        ingredient: req.query.ingredient,
        dietTag: req.query.dietTag
      };

      const recipes = await RecipeService.searchRecipes(filters);
      res.json(recipes);
    } catch (error) {
      console.error('Error searching recipes:', error);
      res.status(500).json({ error: 'Failed to search recipes' });
    }
  }

  async updateRecipe(req, res) {
    try {
      const recipe = await RecipeService.updateRecipe(req.params.id, req.body);
      if (!recipe) {
        return res.status(404).json({ error: 'Recipe not found' });
      }
      res.json(recipe);
    } catch (error) {
      console.error('Error updating recipe:', error);
      res.status(500).json({ error: 'Failed to update recipe' });
    }
  }

  async deleteRecipe(req, res) {
    try {
      const deleted = await RecipeService.deleteRecipe(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: 'Recipe not found' });
      }
      res.status(204).send();
    } catch (error) {
      console.error('Error deleting recipe:', error);
      res.status(500).json({ error: 'Failed to delete recipe' });
    }
  }
}

module.exports = new RecipeController();
