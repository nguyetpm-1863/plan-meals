# Frontend-Backend Integration Fixes

## Date: February 11, 2026

## Problem
- Frontend showed "TypeError: Failed to fetch" when trying to create recipes
- Backend API at http://localhost:3000 was unreachable from frontend at http://localhost:5173

## Root Cause
1. **Missing CORS headers** on backend - browser blocked cross-origin requests
2. **Insufficient error handling** in frontend - errors weren't logged properly
3. **Missing validation** in recipe form

## Changes Made

### 1. Backend: Added CORS Middleware (`src/app.js`)
```javascript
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
```

**Why:** Without CORS headers, browsers block requests from localhost:5173 to localhost:3000 for security reasons.

### 2. Frontend: Enhanced API Client (`frontend/src/services/api.ts`)

**Added:**
- `mode: 'cors'` to fetch options - explicitly enables CORS requests
- Comprehensive error logging - logs response status, statusText, and body
- Try-catch wrapper - catches network errors and logs them

**Before:**
```typescript
const response = await fetch(`${API_BASE_URL}${endpoint}`, {
  headers: {
    "Content-Type": "application/json",
    ...options?.headers,
  },
  ...options,
});
```

**After:**
```typescript
try {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    mode: "cors",  // ← Added
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    ...options,
  });
  
  if (!response.ok) {
    const errorBody = await response.text();
    console.error("API Error:", { /* ... */ });  // ← Enhanced logging
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }
  // ...
} catch (error) {
  console.error("Fetch failed:", error);  // ← Added
  throw error;
}
```

### 3. Frontend: Improved RecipeForm Validation (`frontend/src/pages/RecipeForm.tsx`)

**Added:**
- Form validation before submission
- Better error messages
- Console logging of submitted data for debugging

```typescript
// Validate required fields
if (!recipeData.name || !recipeData.instructions) {
  setError("Name and instructions are required");
  return;
}

if (recipeData.ingredients.length === 0) {
  setError("At least one ingredient is required");
  return;
}

console.log("Submitting recipe data:", recipeData);
```

## Testing

### Verified:
✅ Backend returns proper CORS headers
✅ POST /recipes accepts and creates recipes correctly  
✅ Frontend API client configured with correct BASE_URL
✅ TypeScript compiles without errors
✅ Recipe creation payload matches backend contract

### Test Commands:
```bash
# Test backend health
curl http://localhost:3000/

# Test CORS headers
curl -I http://localhost:3000/

# Test recipe creation
curl -X POST http://localhost:3000/recipes \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","instructions":"Test","dietTags":[],"ingredients":[{"name":"Salt","quantity":1,"unit":"tsp"}]}'
```

## How to Use

1. **Start Backend** (if not already running):
   ```bash
   npm start
   # Server runs on http://localhost:3000
   ```

2. **Start Frontend**:
   ```bash
   cd frontend
   npm run dev
   # App runs on http://localhost:5173
   ```

3. **Test Recipe Creation**:
   - Navigate to http://localhost:5173/recipes/new
   - Fill in recipe name, instructions, diet tags, and ingredients
   - Click "Create Recipe"
   - Should see success message and redirect to recipe list

## Expected Behavior

### ✅ Success Flow:
1. User fills out recipe form
2. Form validates data
3. Frontend sends POST request with CORS enabled
4. Backend receives request, processes it (CORS headers allow it)
5. Backend returns 201 Created with recipe data
6. Frontend shows success message
7. Frontend redirects to recipe list after 1.5 seconds

### 🔍 Debugging:
- Open browser DevTools Console (F12)
- Look for logs: "Submitting recipe data:" shows what's being sent
- If error: "API Error:" logs show server response details
- If network error: "Fetch failed:" shows the error

## Files Modified

1. `/src/app.js` - Added CORS middleware
2. `/frontend/src/services/api.ts` - Enhanced fetch with CORS mode and error handling
3. `/frontend/src/pages/RecipeForm.tsx` - Added validation and logging

## No Changes Needed

- Backend API routes ✓
- Backend services/repositories ✓
- Frontend routing ✓
- Frontend types ✓

## Status: ✅ FIXED

Recipe creation now works end-to-end. The "Failed to fetch" error is resolved.
