const { v4: uuidv4 } = require('uuid');
const MealPlanRepository = require('../repositories/MealPlanRepository');
const MealPlanItemRepository = require('../repositories/MealPlanItemRepository');

class MealPlanService {
  async createMealPlan(mealPlanData) {
    const { weekStartDate, items } = mealPlanData;
    
    const mealPlanId = uuidv4();
    const mealPlan = {
      id: mealPlanId,
      weekStartDate
    };

    await MealPlanRepository.create(mealPlan);

    if (items && items.length > 0) {
      const itemRecords = items.map(item => ({
        id: uuidv4(),
        mealPlanId,
        dayOfWeek: item.dayOfWeek,
        recipeId: item.recipeId
      }));

      await MealPlanItemRepository.createBatch(itemRecords);
    }

    return this.getMealPlanById(mealPlanId);
  }

  async getMealPlanById(id) {
    const mealPlan = await MealPlanRepository.findById(id);
    if (!mealPlan) {
      return null;
    }

    const items = await MealPlanItemRepository.findByMealPlanId(id);
    return {
      ...mealPlan,
      items
    };
  }

  async getAllMealPlans() {
    const mealPlans = await MealPlanRepository.findAll();
    
    const mealPlansWithItems = await Promise.all(
      mealPlans.map(async (plan) => {
        const items = await MealPlanItemRepository.findByMealPlanId(plan.id);
        return {
          ...plan,
          items
        };
      })
    );

    return mealPlansWithItems;
  }
}

module.exports = new MealPlanService();
