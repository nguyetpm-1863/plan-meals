# Meal Planner Frontend

React + TypeScript frontend for the Meal Planner application.

## Tech Stack

- React 18
- TypeScript
- Vite
- React Router DOM

## Installation

```bash
npm install
```

## Running the Application

```bash
npm run dev
```

The application will start on `http://localhost:5173`

**Important:** Make sure the backend API is running on `http://localhost:3000` before starting the frontend.

## Building for Production

```bash
npm run build
```

## Features

### 1. Recipe Management
- **Recipe List** (`/recipes`): View all recipes with search and filter capabilities
  - Search by recipe name
  - Filter by ingredient
  - Filter by diet tag
- **Create Recipe** (`/recipes/new`): Add new recipes with ingredients
- **Edit Recipe** (`/recipes/edit/:id`): Update existing recipes
- **Delete Recipe**: Remove recipes from the list

### 2. Weekly Meal Plan
- **Meal Plans** (`/meal-plans`): Create and view weekly meal plans
  - Create meal plan for 7 days (Monday-Sunday)
  - Assign multiple recipes to each day
  - View all existing meal plans

### 3. Grocery List
- **Grocery List** (`/grocery-list/:id`): View automatically generated shopping list
  - Merged ingredients from all recipes in a meal plan
  - Aggregated quantities for duplicate ingredients

## Project Structure

```
frontend/
├── src/
│   ├── pages/
│   │   ├── RecipeList.tsx      # Recipe listing with filters
│   │   ├── RecipeForm.tsx      # Create/Edit recipe form
│   │   ├── MealPlanPage.tsx    # Meal plan management
│   │   └── GroceryListPage.tsx # Grocery list view
│   ├── services/
│   │   └── api.ts              # API service layer
│   ├── types/
│   │   └── index.ts            # TypeScript types
│   ├── App.tsx                 # Main app with routing
│   ├── main.tsx                # Application entry point
│   └── index.css               # Global styles
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## API Integration

The frontend connects to the backend REST API at `http://localhost:3000`:

- `POST /recipes` - Create recipe
- `GET /recipes` - List/search recipes
- `GET /recipes/:id` - Get recipe details
- `PUT /recipes/:id` - Update recipe
- `DELETE /recipes/:id` - Delete recipe
- `POST /meal-plans` - Create meal plan
- `GET /meal-plans` - List all meal plans
- `GET /meal-plans/:id` - Get meal plan details
- `GET /meal-plans/:id/grocery-list` - Generate grocery list

## Routes

- `/` - Redirects to recipes
- `/recipes` - Recipe list
- `/recipes/new` - Create new recipe
- `/recipes/edit/:id` - Edit recipe
- `/meal-plans` - Meal plan management
- `/grocery-list/:id` - View grocery list for a meal plan

## Notes

- All features are implemented strictly per the specification
- No additional features beyond what's described in `specs/meal-plan.spec.md`
- Minimal UI with basic styling
- TypeScript for type safety
