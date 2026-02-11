const express = require('express');
const RecipeController = require('../controllers/RecipeController');

const router = express.Router();

router.post('/', (req, res) => RecipeController.createRecipe(req, res));
router.get('/', (req, res) => RecipeController.searchRecipes(req, res));
router.get('/:id', (req, res) => RecipeController.getRecipe(req, res));
router.put('/:id', (req, res) => RecipeController.updateRecipe(req, res));
router.delete('/:id', (req, res) => RecipeController.deleteRecipe(req, res));

module.exports = router;
