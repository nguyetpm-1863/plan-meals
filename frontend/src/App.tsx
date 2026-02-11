import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import RecipeList from "./pages/RecipeList";
import RecipeForm from "./pages/RecipeForm";
import IngredientList from "./pages/IngredientList";
import IngredientForm from "./pages/IngredientForm";
import MealPlanList from "./pages/MealPlanList";
import MealPlanForm from "./pages/MealPlanForm";
import MealPlanDetail from "./pages/MealPlanDetail";
import ShoppingListPage from "./pages/ShoppingListPage";
import LanguageSwitcher from "./components/LanguageSwitcher";

function App() {
  const { t } = useTranslation();

  return (
    <BrowserRouter>
      <nav>
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <ul>
            <li>
              <Link to="/recipes">🍳 {t("nav.recipes")}</Link>
            </li>
            <li>
              <Link to="/ingredients">🥕 {t("nav.ingredients")}</Link>
            </li>
            <li>
              <Link to="/meal-plans">🗓️ {t("nav.meal_plans")}</Link>
            </li>
          </ul>
          <LanguageSwitcher />
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<RecipeList />} />

        {/* Recipe Routes */}
        <Route path="/recipes" element={<RecipeList />} />
        <Route path="/recipes/new" element={<RecipeForm />} />
        <Route path="/recipes/:id" element={<RecipeForm />} />
        <Route path="/recipes/edit/:id" element={<RecipeForm />} />

        {/* Ingredient Routes */}
        <Route path="/ingredients" element={<IngredientList />} />
        <Route path="/ingredients/new" element={<IngredientForm />} />
        <Route path="/ingredients/:id" element={<IngredientForm />} />

        {/* Meal Plan Routes */}
        <Route path="/meal-plans" element={<MealPlanList />} />
        <Route path="/meal-plans/new" element={<MealPlanForm />} />
        <Route path="/meal-plans/:id" element={<MealPlanDetail />} />
        <Route path="/meal-plans/:id/edit" element={<MealPlanForm />} />

        {/* Shopping List Route */}
        <Route
          path="/meal-plans/:id/shopping-list"
          element={<ShoppingListPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
