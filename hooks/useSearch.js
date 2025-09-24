import { MealAPI } from "@/services/mealAPI";
import { useState } from "react";
const useSearch = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  const performSearch = async (query) => {
    // No search query
    if (!query.trim()) {
      const randomMeals = await MealAPI.getMultipleRandomMeals();
      return randomMeals
        .map((meal) => MealAPI.transformMealData(meal))
        .filter((meal) => meal !== null);
    }

    // Search by name, and then by ingredient if no results
    const nameResults = await MealAPI.searchMealByName(query);
    let results = nameResults;

    if (results.length === 0) {
      const ingredientResults = await MealAPI.filterByIngredient(query);
      results = ingredientResults;
    }

    return results
      .slice(0, 12)
      .map((meal) => MealAPI.transformMealData(meal))
      .filter((meal) => meal !== null);
  };

  return {
    searchQuery,
    setSearchQuery,
    recipes,
    setRecipes,
    loading,
    initialLoading,
    performSearch,
    setInitialLoading,
    setLoading,
  };
};

export default useSearch;
