import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { enhancedApi } from "../services/recipeAdapter";
import { Recipe, RecipeIngredient } from "../types";
import { IngredientSelector } from "../components/IngredientSelector";
import { TagSelector } from "../components/TagChip";
import { RECIPE_TAGS } from "../constants/data";

export default function RecipeForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [preparation, setPreparation] = useState("");
  const [cookingMethod, setCookingMethod] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [ingredients, setIngredients] = useState<RecipeIngredient[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (isEdit && id) {
      loadRecipe(id);
    }
  }, [id, isEdit]);

  const loadRecipe = async (recipeId: string) => {
    try {
      setLoading(true);
      const recipe = await enhancedApi.getRecipe(recipeId);
      setTitle(recipe.title);
      setDescription(recipe.description || "");
      setPreparation(recipe.preparation || "");
      setCookingMethod(recipe.cookingMethod || "");
      setTags(recipe.tags || []);
      setIngredients(recipe.ingredients || []);
    } catch (err) {
      setError("Failed to load recipe");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleTagToggle = (tag: string) => {
    if (tags.includes(tag)) {
      setTags(tags.filter((t) => t !== tag));
    } else {
      setTags([...tags, tag]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const recipeData: Partial<Recipe> = {
      title,
      description,
      preparation,
      cookingMethod,
      tags,
      ingredients: ingredients.filter((ing) => ing.quantity > 0),
    };

    // Validate required fields
    if (!recipeData.title || !recipeData.preparation) {
      setError("Title and preparation are required");
      return;
    }

    if (!recipeData.ingredients || recipeData.ingredients.length === 0) {
      setError("At least one ingredient with quantity is required");
      return;
    }

    console.log("Submitting recipe data:", recipeData);

    try {
      setLoading(true);
      if (isEdit && id) {
        await enhancedApi.updateRecipe(id, recipeData);
        setSuccess("Recipe updated successfully!");
      } else {
        await enhancedApi.createRecipe(recipeData);
        setSuccess("Recipe created successfully!");
      }
      setTimeout(() => navigate("/recipes"), 1500);
    } catch (err) {
      setError(`Failed to ${isEdit ? "update" : "create"} recipe`);
      console.error("Recipe submission error:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading && isEdit) return <div className="loading">Loading...</div>;

  return (
    <div className="container">
      <h1>📝 {isEdit ? "Edit Recipe" : "Create New Recipe"}</h1>

      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Recipe Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Grilled Chicken with Vegetables"
              required
            />
          </div>

          <div className="form-group">
            <label>Short Description</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief description of the dish (optional)"
            />
          </div>

          <TagSelector
            availableTags={RECIPE_TAGS.map((t) => t.value)}
            selectedTags={tags}
            onTagToggle={handleTagToggle}
          />

          <IngredientSelector
            selectedIngredients={ingredients}
            onChange={setIngredients}
          />

          <div className="form-group">
            <label>Preparation Steps *</label>
            <textarea
              value={preparation}
              onChange={(e) => setPreparation(e.target.value)}
              placeholder="Step-by-step preparation instructions..."
              required
              rows={5}
            />
          </div>

          <div className="form-group">
            <label>Cooking Method</label>
            <textarea
              value={cookingMethod}
              onChange={(e) => setCookingMethod(e.target.value)}
              placeholder="Detailed cooking instructions (optional)"
              rows={3}
            />
          </div>

          <div style={{ display: "flex", gap: "0.5rem", marginTop: "1.5rem" }}>
            <button type="submit" disabled={loading}>
              {loading
                ? "Saving..."
                : isEdit
                  ? "✓ Update Recipe"
                  : "✓ Create Recipe"}
            </button>
            <button
              type="button"
              onClick={() => navigate("/recipes")}
              style={{ backgroundColor: "#6c757d" }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
