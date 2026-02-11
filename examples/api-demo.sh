#!/bin/bash

# Example API usage for Meal Planner

BASE_URL="http://localhost:3000"

echo "=== Creating Recipe 1: Grilled Chicken ==="
RECIPE1=$(curl -s -X POST "$BASE_URL/recipes" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Grilled Chicken",
    "instructions": "Season chicken with salt and pepper. Grill for 15 minutes.",
    "dietTags": ["keto", "low-carb"],
    "ingredients": [
      { "name": "Chicken", "quantity": 500, "unit": "g" },
      { "name": "Salt", "quantity": 1, "unit": "tsp" },
      { "name": "Pepper", "quantity": 0.5, "unit": "tsp" }
    ]
  }')
echo "$RECIPE1" | jq .
RECIPE1_ID=$(echo "$RECIPE1" | jq -r .id)

echo ""
echo "=== Creating Recipe 2: Chicken Salad ==="
RECIPE2=$(curl -s -X POST "$BASE_URL/recipes" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Chicken Salad",
    "instructions": "Mix chicken with vegetables and dressing.",
    "dietTags": ["low-carb"],
    "ingredients": [
      { "name": "Chicken", "quantity": 300, "unit": "g" },
      { "name": "Lettuce", "quantity": 100, "unit": "g" },
      { "name": "Tomato", "quantity": 2, "unit": "pcs" }
    ]
  }')
echo "$RECIPE2" | jq .
RECIPE2_ID=$(echo "$RECIPE2" | jq -r .id)

echo ""
echo "=== Search Recipes by Ingredient: Chicken ==="
curl -s "$BASE_URL/recipes?ingredient=chicken" | jq .

echo ""
echo "=== Filter Recipes by Diet Tag: keto ==="
curl -s "$BASE_URL/recipes?dietTag=keto" | jq .

echo ""
echo "=== Creating Weekly Meal Plan ==="
MEALPLAN=$(curl -s -X POST "$BASE_URL/meal-plans" \
  -H "Content-Type: application/json" \
  -d "{
    \"weekStartDate\": \"2026-02-10\",
    \"items\": [
      { \"dayOfWeek\": 1, \"recipeId\": \"$RECIPE1_ID\" },
      { \"dayOfWeek\": 3, \"recipeId\": \"$RECIPE2_ID\" },
      { \"dayOfWeek\": 5, \"recipeId\": \"$RECIPE1_ID\" }
    ]
  }")
echo "$MEALPLAN" | jq .
MEALPLAN_ID=$(echo "$MEALPLAN" | jq -r .id)

echo ""
echo "=== Generate Grocery List ==="
curl -s "$BASE_URL/meal-plans/$MEALPLAN_ID/grocery-list" | jq .

echo ""
echo "=== Get All Recipes ==="
curl -s "$BASE_URL/recipes" | jq .
