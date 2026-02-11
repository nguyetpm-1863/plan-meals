const express = require('express');
const recipeRoutes = require('./routes/recipes');
const mealPlanRoutes = require('./routes/mealPlans');

const app = express();

// Enable CORS for frontend
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  
  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  
  next();
});

app.use(express.json());

app.use('/recipes', recipeRoutes);
app.use('/meal-plans', mealPlanRoutes);

app.get('/', (req, res) => {
  res.json({
    message: 'Meal Planner API',
    endpoints: {
      recipes: '/recipes',
      mealPlans: '/meal-plans'
    }
  });
});

module.exports = app;
