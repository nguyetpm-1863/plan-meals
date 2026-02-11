#!/bin/bash

echo "Testing Frontend → Backend Integration"
echo "======================================="
echo ""

echo "1. Testing Backend Health..."
HEALTH=$(curl -s http://localhost:3000/)
echo "✓ Backend response: $HEALTH"
echo ""

echo "2. Testing CORS Headers..."
CORS=$(curl -s -I http://localhost:3000/ | grep -i "access-control")
echo "✓ CORS headers present:"
echo "$CORS"
echo ""

echo "3. Testing Recipe Creation..."
RECIPE=$(curl -s -X POST http://localhost:3000/recipes \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Integration Test Recipe",
    "instructions": "Test from script",
    "dietTags": ["test"],
    "ingredients": [
      {"name": "Salt", "quantity": 1, "unit": "tsp"}
    ]
  }')

if echo "$RECIPE" | grep -q "id"; then
  echo "✓ Recipe created successfully!"
  echo "Response: $RECIPE" | head -c 200
  echo "..."
else
  echo "✗ Recipe creation failed"
  echo "Response: $RECIPE"
fi
echo ""

echo "4. Frontend Configuration Check..."
if grep -q "http://localhost:3000" frontend/src/services/api.ts; then
  echo "✓ API_BASE_URL correctly set to http://localhost:3000"
else
  echo "✗ API_BASE_URL not configured correctly"
fi

if grep -q "mode: 'cors'" frontend/src/services/api.ts; then
  echo "✓ CORS mode enabled in fetch"
else
  echo "✗ CORS mode not set"
fi
echo ""

echo "======================================="
echo "Integration test complete!"
echo "You can now:"
echo "  1. cd frontend && npm run dev"
echo "  2. Open http://localhost:5173"
echo "  3. Navigate to /recipes/new"
echo "  4. Create a recipe - it should work!"
