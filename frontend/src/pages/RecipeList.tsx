import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { enhancedApi } from "../services/recipeAdapter";
import { Recipe } from "../types";
import { TagChip } from "../components/TagChip";
import { RECIPE_TAGS } from "../constants/data";

export default function RecipeList() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const fetchRecipes = async () => {
    try {
      setLoading(true);
      const filters: any = {};
      if (searchTerm) filters.search = searchTerm;
      if (selectedTags.length > 0) filters.tag = selectedTags[0]; // Backend supports single tag

      const data = await enhancedApi.getRecipes(filters);
      setRecipes(data);
      setError("");
    } catch (err) {
      setError("Failed to load recipes");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

  const handleSearch = () => {
    fetchRecipes();
  };

  const handleTagFilter = (tag: string) => {
    const newTags = selectedTags.includes(tag)
      ? selectedTags.filter((t) => t !== tag)
      : [tag]; // Single tag for now
    setSelectedTags(newTags);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this recipe?")) return;

    try {
      await enhancedApi.deleteRecipe(id);
      setRecipes(recipes.filter((r) => r.id !== id));
    } catch (err) {
      setError("Failed to delete recipe");
      console.error(err);
    }
  };

  // Client-side tag filtering (since backend has single tag only)
  const filteredRecipes =
    selectedTags.length > 0
      ? recipes.filter((recipe) =>
          selectedTags.some((tag) => recipe.tags.includes(tag)),
        )
      : recipes;

  if (loading) return <div className="loading">Loading recipes...</div>;

  return (
    <div className="container">
      <h1>🍳 Recipes</h1>

      {error && <div className="error">{error}</div>}

      <div className="card" style={{ marginBottom: "2rem" }}>
        <div className="form-group">
          <label>Search by name:</label>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Recipe name..."
              style={{ flex: 1, marginBottom: 0 }}
            />
            <button onClick={handleSearch}>🔍 Search</button>
          </div>
        </div>

        <div className="form-group">
          <label>Filter by tags:</label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
            {RECIPE_TAGS.map((tagInfo) => (
              <TagChip
                key={tagInfo.value}
                tag={tagInfo.label}
                selected={selectedTags.includes(tagInfo.value)}
                clickable
                onClick={() => handleTagFilter(tagInfo.value)}
              />
            ))}
          </div>
          {selectedTags.length > 0 && (
            <button
              onClick={() => setSelectedTags([])}
              style={{
                marginTop: "0.5rem",
                fontSize: "0.875rem",
                backgroundColor: "#6c757d",
                padding: "0.25rem 0.75rem",
              }}
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <Link to="/recipes/new">
          <button>➕ Create New Recipe</button>
        </Link>
      </div>

      {filteredRecipes.length === 0 ? (
        <div className="card">No recipes found</div>
      ) : (
        <div style={{ display: "grid", gap: "1rem" }}>
          {filteredRecipes.map((recipe) => (
            <div
              key={recipe.id}
              className="card"
              style={{ borderLeft: "4px solid #007bff" }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "start",
                  marginBottom: "0.5rem",
                }}
              >
                <h3 style={{ margin: 0 }}>{recipe.title}</h3>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <Link to={`/recipes/edit/${recipe.id}`}>
                    <button style={{ padding: "0.25rem 0.75rem" }}>
                      ✏️ Edit
                    </button>
                  </Link>
                  <button
                    onClick={() => handleDelete(recipe.id)}
                    style={{
                      backgroundColor: "#dc3545",
                      padding: "0.25rem 0.75rem",
                    }}
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>

              {recipe.description && (
                <p style={{ color: "#666", marginBottom: "0.75rem" }}>
                  {recipe.description}
                </p>
              )}

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  marginBottom: "0.75rem",
                }}
              >
                {recipe.tags.map((tag, idx) => (
                  <TagChip key={idx} tag={tag} />
                ))}
              </div>

              <div style={{ marginBottom: "0.75rem" }}>
                <strong>🥘 Ingredients:</strong>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.5rem",
                    marginTop: "0.5rem",
                  }}
                >
                  {recipe.ingredients.map((ing, idx) => (
                    <span
                      key={idx}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        padding: "0.25rem 0.5rem",
                        backgroundColor: "#f0f0f0",
                        borderRadius: "4px",
                        fontSize: "0.875rem",
                      }}
                    >
                      <span style={{ marginRight: "0.25rem" }}>{ing.icon}</span>
                      {ing.name}: {ing.quantity} {ing.unit}
                    </span>
                  ))}
                </div>
              </div>

              {recipe.preparation && (
                <details>
                  <summary
                    style={{
                      cursor: "pointer",
                      fontWeight: 500,
                      marginBottom: "0.5rem",
                    }}
                  >
                    📋 Preparation Steps
                  </summary>
                  <p style={{ marginLeft: "1rem", whiteSpace: "pre-wrap" }}>
                    {recipe.preparation}
                  </p>
                </details>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
