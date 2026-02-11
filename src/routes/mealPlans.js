const express = require('express');
const MealPlanController = require('../controllers/MealPlanController');

const router = express.Router();

router.post('/', (req, res) => MealPlanController.createMealPlan(req, res));
router.get('/', (req, res) => MealPlanController.getAllMealPlans(req, res));
router.get('/:id', (req, res) => MealPlanController.getMealPlan(req, res));
router.get('/:id/grocery-list', (req, res) => MealPlanController.getGroceryList(req, res));

module.exports = router;
