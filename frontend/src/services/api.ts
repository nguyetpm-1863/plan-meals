const API_BASE_URL = "http://localhost:3000";

async function request<T>(endpoint: string, options?: RequestInit): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      mode: "cors",
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
      ...options,
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error("API Error:", {
        status: response.status,
        statusText: response.statusText,
        body: errorBody,
      });
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    if (response.status === 204) {
      return null as T;
    }

    return response.json();
  } catch (error) {
    console.error("Fetch failed:", error);
    throw error;
  }
}

export const api = {
  // Recipe endpoints
  createRecipe: (data: any) =>
    request("/recipes", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  getRecipes: (params?: {
    search?: string;
    ingredient?: string;
    dietTag?: string;
  }) => {
    const queryString = new URLSearchParams(
      Object.entries(params || {}).filter(([_, v]) => v),
    ).toString();
    return request(`/recipes${queryString ? `?${queryString}` : ""}`);
  },

  getRecipe: (id: string) => request(`/recipes/${id}`),

  updateRecipe: (id: string, data: any) =>
    request(`/recipes/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  deleteRecipe: (id: string) =>
    request(`/recipes/${id}`, {
      method: "DELETE",
    }),

  // Meal Plan endpoints
  createMealPlan: (data: any) =>
    request("/meal-plans", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  getMealPlans: () => request("/meal-plans"),

  getMealPlan: (id: string) => request(`/meal-plans/${id}`),

  deleteMealPlan: (id: string) =>
    request(`/meal-plans/${id}`, {
      method: "DELETE",
    }),

  getGroceryList: (id: string) => request(`/meal-plans/${id}/grocery-list`),
};
