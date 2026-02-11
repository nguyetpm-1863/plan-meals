const MealPlanService = require('../services/MealPlanService');
const GroceryListService = require('../services/GroceryListService');

class MealPlanController {
  async createMealPlan(req, res) {
    try {
      const mealPlan = await MealPlanService.createMealPlan(req.body);
      res.status(201).json(mealPlan);
    } catch (error) {
      console.error('Error creating meal plan:', error);
      res.status(500).json({ error: 'Failed to create meal plan' });
    }
  }

  async getMealPlan(req, res) {
    try {
      const mealPlan = await MealPlanService.getMealPlanById(req.params.id);
      if (!mealPlan) {
        return res.status(404).json({ error: 'Meal plan not found' });
      }
      res.json(mealPlan);
    } catch (error) {
      console.error('Error getting meal plan:', error);
      res.status(500).json({ error: 'Failed to get meal plan' });
    }
  }

  async getAllMealPlans(req, res) {
    try {
      const mealPlans = await MealPlanService.getAllMealPlans();
      res.json(mealPlans);
    } catch (error) {
      console.error('Error getting meal plans:', error);
      res.status(500).json({ error: 'Failed to get meal plans' });
    }
  }

  async getGroceryList(req, res) {
    try {
      const groceryList = await GroceryListService.generateGroceryList(req.params.id);
      res.json(groceryList);
    } catch (error) {
      console.error('Error generating grocery list:', error);
      res.status(500).json({ error: 'Failed to generate grocery list' });
    }
  }
}

module.exports = new MealPlanController();
