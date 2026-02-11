# Meal Planner API

Backend API for managing recipes, meal plans, and generating grocery lists.

## Tech Stack

- Node.js + Express
- SQLite
- Architecture: Controller / Service / Repository

## Installation

```bash
npm install
```

## Running the Server

```bash
npm start
```

Server runs on `http://localhost:3000`

## Testing

```bash
npm test
```

## API Endpoints

### Recipes

#### Create Recipe
```http
POST /recipes
Content-Type: application/json

{
  "name": "Grilled Chicken",
  "instructions": "Season and grill chicken...",
  "dietTags": ["keto", "low-carb"],
  "ingredients": [
    { "name": "Chicken", "quantity": 500, "unit": "g" },
    { "name": "Salt", "quantity": 1, "unit": "tsp" }
  ]
}
```

#### Get All Recipes / Search
```http
GET /recipes
GET /recipes?search=chicken
GET /recipes?ingredient=chicken
GET /recipes?dietTag=keto
```

#### Get Recipe by ID
```http
GET /recipes/:id
```

#### Update Recipe
```http
PUT /recipes/:id
Content-Type: application/json

{
  "name": "Updated Recipe Name",
  "instructions": "Updated instructions...",
  "dietTags": ["vegan"],
  "ingredients": [...]
}
```

#### Delete Recipe
```http
DELETE /recipes/:id
```

### Meal Plans

#### Create Meal Plan
```http
POST /meal-plans
Content-Type: application/json

{
  "weekStartDate": "2026-02-10",
  "items": [
    { "dayOfWeek": 1, "recipeId": "recipe-uuid-1" },
    { "dayOfWeek": 2, "recipeId": "recipe-uuid-2" }
  ]
}
```

Note: `dayOfWeek` is 1-7 (Monday = 1, Sunday = 7)

#### Get All Meal Plans
```http
GET /meal-plans
```

#### Get Meal Plan by ID
```http
GET /meal-plans/:id
```

#### Generate Grocery List
```http
GET /meal-plans/:id/grocery-list
```

Returns merged ingredients from all recipes in the meal plan.

## Project Structure

```
src/
├── config/
│   └── database.js          # SQLite database connection
├── models/
│   └── schema.sql           # Database schema
├── repositories/
│   ├── RecipeRepository.js
│   ├── IngredientRepository.js
│   ├── MealPlanRepository.js
│   └── MealPlanItemRepository.js
├── services/
│   ├── RecipeService.js
│   ├── MealPlanService.js
│   └── GroceryListService.js
├── controllers/
│   ├── RecipeController.js
│   └── MealPlanController.js
├── routes/
│   ├── recipes.js
│   └── mealPlans.js
├── app.js                   # Express app setup
└── server.js                # Server entry point
```

## Features Implemented

✅ CRUD Recipe with ingredients
✅ Search recipes by name
✅ Filter recipes by ingredient
✅ Filter recipes by diet tag
✅ Create weekly meal plan
✅ Generate grocery list with merged ingredients
✅ Controller / Service / Repository separation

## Database Schema

- **recipes**: id, name, instructions, diet_tags, created_at
- **ingredients**: id, recipe_id, name, quantity, unit
- **meal_plans**: id, week_start_date
- **meal_plan_items**: id, meal_plan_id, day_of_week, recipe_id

## Notes

- Database file is created at `data/meal-planner.db`
- Grocery list merges ingredients with matching name and unit (case-insensitive)
- Ingredients with different units (e.g., g vs kg) are kept separate
