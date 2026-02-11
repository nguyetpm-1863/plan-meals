# Meal Planner & Grocery List – Specification (SDD)

## 1. Objective

To build a **recipe management** application that allows users to:

* Manage a master list of **Ingredients** (first-class entities)
* Save recipes with ingredients and quantities
* Create **Weekly Meal Plans** with **Meal Groups/Profiles**
* Automatically generate **Shopping Lists** (combining ingredients with group multipliers)
* Search by **ingredients** and **visual tags**

---

## 2. Scope

### In-scope

#### Ingredient Management
* **Ingredients as First-Class Entities**
  * Master ingredient list
  * Predefined ingredients selectable in recipes
  * Users can add new ingredients to master list
  * Each ingredient has: name, unit, icon (emoji)
  * Avoids free-text ingredient entry

#### Recipe Management
* CRUD Recipe with enhanced fields:
  * **title** (required)
  * **description** (optional short text)
  * **ingredients** (ingredient selection + quantity)
  * **tags** displayed as visual chips/badges
  * **preparation steps** (text)
  * **cooking method** (text)
* Edit recipe: If recipe changes, meal plan remains unchanged
* Tags for filtering: vegan, keto, low-carb, baby-friendly, etc.
* Recipe List: shows title, tags (chips), short description
* Recipe Detail: full info + edit action

#### Meal Group / Profile
* Multiple meal groups per account (e.g., Single, Couple, Family, Baby)
* Each group has a **multiplier** (e.g., Family = x3, Baby = x0.5)
* Ingredient quantities scale based on selected group
* Group selection affects meal plan and shopping list

#### Weekly Meal Plan
* weekStartDate is Monday
* Create meal plan for 7 days (Mon-Sun)
* Each day can have multiple recipes
* One recipe appears only once per week
* Based on selected Meal Group

#### Shopping List (NEW)
* Generated from ONE selected Weekly Meal Plan
* Aggregates ingredients from all recipes in the week
* Applies Meal Group multiplier
* Merges same ingredients (same name + unit)
* UI: Checklist style with:
  * Ingredient icon + name + total quantity
  * Toggle purchased / unpurchased
* Accessible directly from Weekly Meal Plan

#### UI/UX Requirements
* Modern, colorful UI (Material UI / Tailwind)
* Icons for ingredients, recipes, shopping list
* Visual tag chips (NO plain text)
* Minimal list views
* Detail screens for full editing
* Clear visual hierarchy

#### Validation
* No blank input allowed
* Error toast messages
* If no meal plan selected, no shopping list displayed
* If meal plan exists, shopping list is generated

#### Technical
* SQL database
* Search & filter: case-insensitive, multi-select ingredients
* No limit on ingredients per recipe
* No limit on recipes per day

### Out-of-Scope

* Advanced User Authentication
* Detailed Nutrition Calories
* Mobile App
* Public Recipe Sharing

---

## 3. Terminology

* **Ingredient**: First-class entity in master list (name, unit, icon)
* **Recipe**: Cooking recipe with title, description, ingredients, tags
* **Tag**: Visual chip/badge for categorization (diet, type, etc.)
* **Meal Group/Profile**: Group with multiplier (Single, Couple, Family, Baby)
* **Meal Plan**: Weekly plan for 7 days with selected group
* **Shopping List**: Checklist generated from meal plan with scaled quantities

---

## 4. Functional Requirements

### FR-01: Ingredient Management (FULL CRUD)

#### Ingredient List Screen
* **Route:** `/ingredients`
* **Display:**
  * Minimal list view
  * Each item shows: icon + name + unit
  * Action buttons: Edit, Delete
* **Actions:**
  * Create New Ingredient button (navigate to `/ingredients/new`)
  * Edit button (navigate to `/ingredients/:id`)
  * Delete button (with confirmation)

#### Ingredient Detail / Form Screen
* **Routes:**
  * Create: `/ingredients/new`
  * Edit: `/ingredients/:id`
* **Fields:**
  * name (required, text input)
  * unit (required, text input or dropdown: g, ml, pcs, kg, L, etc.)
  * icon (emoji picker or text input)
* **Validations:**
  * No blank name or unit
  * No duplicate ingredient names
  * Show error toast on validation failure
* **Actions:**
  * Save button (create or update)
  * Cancel button (navigate back to list)

#### Ingredient Selection in Recipes
* **Dropdown/autocomplete from master list**
* Add quantity for selected ingredient
* No free-text ingredient entry allowed
* Must select from existing ingredients

### FR-02: Recipe Management (UPDATED)

* **Create / Edit / Delete Recipes**

* **Recipe Fields:**
  * **title** (required) - Recipe name
  * **description** (optional) - Short description text
  * **ingredients[]** - Selected from master list + quantity
    * ingredientId (FK to master ingredient)
    * quantity (number)
  * **preparation** (text) - Preparation steps
  * **cookingMethod** (text) - Cooking instructions
  * **tags[]** - Visual chips (vegan, keto, baby-friendly, etc.)

* **Recipe List Screen:**
  * Display: title, tags (as chips), description
  * Compact card view
  * Filter by tags

* **Recipe Detail Screen:**
  * Full recipe information
  * Edit action button
  * Ingredient list with icons

### FR-03: Recipe Search & Filtering (UPDATED)

* Search by recipe title (case-insensitive)
* Filter by ingredient (multi-select from master list)
* Filter by tag (visual chip selection)
* Results update in real-time

### FR-04: Meal Group Management (NEW)

* **Create / Select Meal Group**
  * Group name (e.g., Single, Couple, Family, Baby)
  * Multiplier value (e.g., x1, x2, x3, x0.5)

* **Apply Group to Meal Plan**
  * Select active group when creating/viewing meal plan
  * Ingredient quantities scale by multiplier

* **Predefined Groups:**
  * Single: x1
  * Couple: x2
  * Family: x3
  * Baby: x0.5

### FR-05: Weekly Meal Plan (FULL CRUD)

#### Meal Plan List Screen
* **Route:** `/meal-plans`
* **Display:**
  * All existing meal plans
  * Each item shows:
    * Week start date
    * Meal group (profile) name
    * Preview of recipes (e.g., "5 recipes this week")
  * Action buttons: View, Edit, Delete
* **Actions:**
  * Create New Meal Plan button (navigate to `/meal-plans/new`)
  * View button (navigate to `/meal-plans/:id`)
  * Edit button (navigate to `/meal-plans/:id/edit`)
  * Delete button (with confirmation)

#### Meal Plan Create Screen
* **Route:** `/meal-plans/new`
* **UI:**
  * Week start date picker (must be Monday)
  * Meal group selector (Single, Couple, Family, Baby)
  * 7-day grid (Mon-Sun)
  * Each day: multi-select recipes
* **Validations:**
  * weekStartDate must be Monday
  * At least one recipe required
  * Same recipe max once per week
* **Actions:**
  * Save button (create meal plan)
  * Cancel button (navigate back)

#### Meal Plan Detail / View Screen
* **Route:** `/meal-plans/:id`
* **Display:**
  * Week start date
  * Selected meal group
  * 7 days with assigned recipes
  * Ingredient quantities (scaled by multiplier)
* **Actions:**
  * Edit button (navigate to `/meal-plans/:id/edit`)
  * Delete button
  * **Generate Shopping List button** (navigate to `/meal-plans/:id/shopping-list`)

#### Meal Plan Edit Screen
* **Route:** `/meal-plans/:id/edit`
* **UI:** Same as Create screen but pre-filled
* **Actions:**
  * Change meal group
  * Add/remove recipes per day
  * Update button (save changes)
  * Cancel button (navigate back)

### FR-06: Shopping List Generation (NEW)

#### Shopping List Screen
* **Route:** `/meal-plans/:id/shopping-list`
* **Access:** From Meal Plan Detail screen ("Generate Shopping List" button)
* **Data Source:** ONE selected weekly meal plan

* **Generate from Meal Plan:**
  * Aggregate all ingredients from all recipes in the meal plan
  * Apply meal group multiplier to quantities
  * Merge ingredients with same name + unit
  * Display total quantity per ingredient

* **Shopping List UI:**
  * Checklist style
  * Progress bar showing purchased % completion
  * Each item shows:
    * Checkbox (purchased / unpurchased)
    * Ingredient icon (emoji)
    * Ingredient name
    * Total quantity + unit (scaled by multiplier)
  * Toggle item status on click
  * Visual distinction for purchased items (opacity, strikethrough)
  * Purchased items move to bottom or stay in place (configurable)

* **State Management:**
  * Shopping list items stored in frontend state (NOT backend)
  * Checkbox state persists during session
  * If user navigates away and returns, state resets (acceptable for MVP)

### FR-07: Multi-language Support (i18n)

#### Language Support
* **Default language:** English (en)
* **Supported languages:** English (en), Vietnamese (vi)
* **Implementation:** react-i18next or equivalent i18n library

#### Language Switcher
* **Location:** Header/Navigation bar
* **UI:** Dropdown or toggle button (EN / VI)
* **Behavior:** Change language immediately without page reload

#### Translation Scope
* **UI text (ALL must use translation keys):**
  * Button labels ("Create", "Edit", "Delete", "Save", "Cancel")
  * Screen titles ("Recipes", "Meal Plans", "Shopping List")
  * Form labels ("Name", "Unit", "Quantity", "Tags")
  * Validation messages ("Name is required", "Invalid date")
  * Navigation links
  * Help text and placeholders

* **User content (NOT translated):**
  * Ingredient names (user-entered)
  * Recipe titles (user-entered)
  * Recipe descriptions
  * Preparation steps

#### Translation Files
* **Location:** `frontend/src/locales/`
  * `en.json` - English translations
  * `vi.json` - Vietnamese translations
* **Format:** JSON key-value pairs
* **Example:**
  ```json
  {
    "common.save": "Save",
    "common.cancel": "Cancel",
    "ingredients.title": "Ingredients",
    "ingredients.create": "Create New Ingredient"
  }
  ```

---

## 5. Application Routes (Frontend)

### Navigation Structure

```
/                              → Home / Dashboard (redirect to /recipes)

/recipes                       → Recipe List
/recipes/new                   → Create Recipe
/recipes/:id                   → View Recipe Detail
/recipes/:id/edit              → Edit Recipe (or use :id with edit mode)

/ingredients                   → Ingredient List
/ingredients/new               → Create Ingredient
/ingredients/:id               → Edit Ingredient

/meal-plans                    → Meal Plan List
/meal-plans/new                → Create Meal Plan
/meal-plans/:id                → View Meal Plan Detail
/meal-plans/:id/edit           → Edit Meal Plan
/meal-plans/:id/shopping-list  → Shopping List for Meal Plan
```

### Navigation Bar / Menu

* **Main Links:**
  * Recipes
  * Ingredients
  * Meal Plans
  * Language Switcher (EN / VI)

* **Icon-based navigation** (recommended)
* **Active route highlighting**

---

## 6. Non-Functional Requirements (NFRs)

### NFR-01: Performance

* Search recipe < **500ms p95** with 1,000 recipes
* Generate Grocery List < **1s**

### NFR-02: Data Integrity

* No data loss on reload
* Meal Plan only references existing recipes

### NFR-03: Maintainability

* Grocery List merging logic is in a separate service
* Tests are available for ingredient merging logic

### NFR-04: Internationalization (i18n)

* All UI text must use translation keys (no hardcoded strings)
* Support English (en) and Vietnamese (vi)
* Language change takes effect immediately
* Translation files organized by feature modules

---

## 7. Given – When – Then (Behavior Scenarios)

### Scenario 1: Creating a Recipe with Ingredient Selection

**Given** user is on recipe creation form  
**When** user selects ingredients from master list and enters quantities  
**Then** recipe is saved with selected ingredients and appears in list

---

### Scenario 2: Search for Recipe by Ingredient

**Given** a recipe exists with the ingredient "Chicken"  
**When** user searches by "Chicken"  
**Then** that recipe is returned with visual tag chips

---

### Scenario 3: Create Weekly Meal Plan with Meal Group

**Given** recipes A and B exist  
**And** user selects "Family" group (x3 multiplier)  
**When** recipe A is assigned to Monday, recipe B to Tuesday  
**Then** meal plan is saved with group multiplier applied

---

### Scenario 4: Generate Shopping List with Group Multiplier

**Given** meal plan for "Family" group (x3) includes:
* Recipe A: 200g Chicken
* Recipe B: 300g Chicken  
**When** shopping list is generated  
**Then** shopping list contains Chicken: 1500g (500g × 3)

---

### Scenario 5: Toggle Shopping List Item

**Given** shopping list is displayed  
**When** user clicks checkbox next to "Chicken 1500g"  
**Then** item is marked as purchased with visual indicator

---

### Scenario 6: Add New Ingredient to Master List

**Given** user is creating a recipe  
**And** needed ingredient doesn't exist in master list  
**When** user adds new ingredient with name, unit, and icon  
**Then** ingredient is added to master list and selectable

---

## 7. Edge Cases

* Ingredient has the same name but different units (g vs kg) → Keep separate
* Recipe is deleted while in use in the Meal Plan → Reference remains, show "Recipe Deleted"
* Meal Plan is empty → No shopping list displayed
* Meal Group multiplier is 0 or negative → Validation error
* Recipe uses ingredient that was deleted from master list → Show error on edit
* Same recipe assigned twice in one week → Prevent with validation

---
## 9. Data Model

### master_ingredients (NEW)

* id (uuid)
* name (unique)
* unit (g, ml, pcs, etc.)
* icon (emoji) 
* createdAt

### meal_groups (NEW)

* id (uuid)
* name (Single, Couple, Family, Baby)
* multiplier (decimal)
* createdAt

### recipes

* id (uuid)
* title (required)
* description (optional text)
* preparation (text)
* cookingMethod (text)  
* tags[] (array: vegan, keto, baby-friendly, etc.)
* createdAt

### recipe_ingredients (UPDATED)

* id (uuid)
* recipeId (FK)
* ingredientId (FK to master_ingredients)
* quantity (decimal)

### meal_plans

* id (uuid)
* weekStartDate (date, must be Monday)
* mealGroupId (FK to meal_groups)

### meal_plan_items

* id (uuid)
* mealPlanId (FK)
* dayOfWeek (1-7)
* recipeId (FK)

### shopping_list_items (NEW - Frontend State Only)

* ingredientId
* ingredientName
* ingredientIcon
* quantity (with group multiplier applied)
* unit
* isPurchased (boolean)

---

## 10. API Contracts (Draft)

### Ingredients

**GET /ingredients**  
Get all master ingredients

**POST /ingredients**  
Create new ingredient  
Body: `{ name, unit, icon }`

### Recipes

**POST /recipes**  
Create recipe  
Body: `{ title, description, preparation, cookingMethod, tags[], ingredients[] }`

**GET /recipes**  
Query: `?search=&ingredient=&tag=`

**GET /recipes/:id**  
Get recipe details

**PUT /recipes/:id**  
Update recipe

**DELETE /recipes/:id**  
Delete recipe

### Meal Groups

**GET /meal-groups**  
Get predefined meal groups

**POST /meal-groups**  
Create custom meal group  
Body: `{ name, multiplier }`

### Meal Plans

**POST /meal-plans**  
Create weekly plan  
Body: `{ weekStartDate, mealGroupId, items[] }`

**GET /meal-plans**  
Get all meal plans

**GET /meal-plans/:id**  
Get meal plan details

### Shopping List

**GET /meal-plans/:id/shopping-list**  
Generate shopping list with group multiplier applied  
Returns: `[{ ingredientId, name, icon, quantity, unit }]`

---

## 11. Test Strategy

### Unit Tests

* Ingredient merge logic with group multiplier
* Recipe validation (title, ingredients required)
* Tag filtering logic
* Shopping list aggregation with scaling

### Integration Tests

* Ingredient → Recipe → Meal Plan → Shopping List flow
* Group multiplier applied correctly
* Tag chip rendering

### UI Tests

* Ingredient selector autocomplete
* Tag chips display and filter
* Shopping list checkbox toggle
* Meal group selection

---

## 12. Success Criteria

* All Given–When–Then scenarios pass
* **Ingredient CRUD fully functional:**
  * Ingredient List screen with Edit/Delete actions
  * Ingredient Create/Edit form with validation
  * Ingredients selectable in recipes (autocomplete)
* **Meal Plan CRUD fully functional:**
  * Meal Plan List screen
  * Meal Plan Create/Edit/Detail screens
  * Meal group selector working
* **Shopping List functional:**
  * Accessible from Meal Plan Detail
  * Route: `/meal-plans/:id/shopping-list`
  * Checklist with checkboxes and progress bar
  * Group multiplier correctly scales quantities
* **i18n fully implemented:**
  * Language switcher (EN / VI) in navigation
  * All UI text uses translation keys
  * No hardcoded strings
  * Translation files (en.json, vi.json) complete
* Visual tag chips (not plain text)
* Modern, colorful UI with icons
* Icon-based navigation
* Clear separation of List / Detail / Edit screens
* No features outside the Spec
* Frontend connects to existing backend
* Application runs locally without errors
* No TypeErrors or Failed to Fetch errors
