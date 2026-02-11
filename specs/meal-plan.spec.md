# Meal Planner & Grocery List – Specification (SDD)

## 1. Objective

To build a **recipe management** application that allows users to:

* Save recipes with ingredients and quantities
* Create **Weekly Meal Plans**
* Automatically generate **Grocery Lists** (combining ingredients)
* Search by **ingredients** and **diet tags**

---

## 2. Scope

### In-scope

* CRUD Recipe
* Edit recipe: If the recipe changes, the meal plan remains the same, only the recipe is updated.

* Ingredient + quantity
* Serving sizes are calculated based on the number of adults or children.
* weekStartDate is Monday; a day can have multiple meal plans, based on ingredients or recipes entered on the last day of the previous week.

* Each account can create multiple menu groups (e.g., for (For the whole family, for babies, etc.) When changing groups, the recipe will be based on the specific recipe for that group.
* One recipe per week, no two recipes appear.

* SQL database
* Diet tags (vegan, keto, low-carb…)
* Weekly Meal Plan (7 days)
* Generate Grocery List from Meal Plan
* Search & filter Recipes: Exact search, case-insensitive, search for multiple ingredients (using multi-select)
* Recipes are presented step-by-step, including: ingredient selection (select + enter the quantity for one adult/child serving), preparation (enter text), cooking method (enter text)
* Validate: No blank input allowed, if there is an error, a toast message will be displayed, selection of the next week's plan is not mandatory, if there is no plan, no shopping plan will be displayed, if there is a plan, the shopping plan will be sent
* No limit on the number of ingredients per recipe, maximum number of recipes per day

### Out-of-Scope

* Advanced User Authentication
* Detailed Nutrition Calories
* Mobile App
* Public Recipe Sharing

---

## 3. Terminology

* **Recipe**: Cooking Recipe
* **Ingredient**: Ingredients
* **Meal Plan**: Weekly Meal Plan
* **Grocery List**: Grouped Shopping List

---

## 4. Functional Requirements

### FR-01: Recipe Management

* Create / Edit / Delete Recipes

* Recipe includes:

* name

* ingredients[] { name, quantity, unit }

* instructions (text)

* dietTags[]

### FR-02: Recipe Search & Filtering

* Search by recipe name
* Filter by ingredient
* Filter by diet tag

### FR-03: Weekly Meal Plan

* Create a Meal Plan for one week (Mon-Sun)
* Each day can be assigned one or more items Recipe

### FR-04: Generating Grocery List

* From Weekly Meal Plan
* Merge duplicate ingredients
* Accumulate quantities by unit

---

## 5. Non-Functional Requirements (NFRs)

### NFR-01: Performance

* Search recipe < **500ms p95** with 1,000 recipes
* Generate Grocery List < **1s**

### NFR-02: Data Integrity

* No data loss on reload
* Meal Plan only references existing recipes

### NFR-03: Maintainability

* Grocery List merging logic is in a separate service
* Tests are available for ingredient merging logic

---
## 6. Given – When – Then (Behavior Scenarios)

### Scenario 1: Creating a Recipe

**Given** the user enters a new recipe
**When** the recipe is saved
**Then** the recipe is saved and appears in List

---

### Scenario 2: Search for Recipe by Ingredient

**Given** a recipe exists with the ingredient "Chicken"

**When** search by "Chicken"

**Then** that recipe is returned

---

### Scenario 3: Create Weekly Meal Plan

**Given** recipes A and B

**When** recipe A is assigned to Monday, recipe B to Tuesday

**Then** the meal plan is saved for that week

---

### Scenario 4: Generate Grocery List

**Given** meal plan includes:

* Recipe A: 200g Chicken
* Recipe B: 300g Chicken

**When** the grocery list is generated

**Then** the grocery list contains 500g Chicken

---

## 7. Edge Cases

* Ingredient has the same name but different units (g vs kg)

* Recipe is deleted while in use in the Meal Plan

* Meal Plan is empty

---
## 8. Data Model

### recipes

* id (uuid)
*name
* instructions
* dietTags[]
* createdAt

###ingredients

* id (uuid)
* recipeId (FK)
*name
* quantity
* unit

### meal_plans

* id (uuid)
* weekStartDate

### meal_plan_items

* mealPlanId (FK)
*dayOfWeek
* recipeId (FK)

---

## 9. API Contracts (Draft)

### POST /recipes

Create recipe

### GET /recipes

Query:

* search
* ingredients
* dietTag

### POST /meal-plans

Create weekly plan

### GET /meal-plans/:id/grocery-list

Generate grocery list

---

## 10. Test Strategy

### Units Tests

* Ingredient merge logic

* Recipe validation

### Integration Tests

* Recipe → Meal Plan → Grocery List flow

---

## 11. Success Criteria

* All Given–When–Then conditions can be tested
* No features outside the Spec
* Repo is generated entirely from the Spec using Agent Mode
