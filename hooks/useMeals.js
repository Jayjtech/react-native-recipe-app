import { useState } from "react";
import { MealAPI } from "@/services/mealAPI";

const useMeals = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [recipes, setRecipes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [featuredRecipe, setFeaturedRecipe] = useState({});
  const [loading, setLoading] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);

      const [apiCategories, randomMeals, featuredMeal] = await Promise.all([
        MealAPI.getCategories(),
        MealAPI.getMultipleRandomMeals(12),
        MealAPI.getRandomMeal(),
      ]);

      // Transform the category data structure
      const transformedCategories = apiCategories.map((cat, index) => ({
        id: index + 1,
        name: cat.strCategory,
        image: cat.strCategoryThumb,
        description: cat.strCategoryDescription,
      }));

      setCategories(transformedCategories);
      if (!selectedCategory) setSelectedCategory(transformedCategories[0].name);

      // Transform the meals
      const transformedMeals = randomMeals
        .map((meal) => MealAPI.transformMealData(meal))
        .filter((meal) => meal !== null);

      setRecipes(transformedMeals);

      // Transform featured meal
      const transformedFeaturedMeal = MealAPI.transformMealData(featuredMeal);
      setFeaturedRecipe(transformedFeaturedMeal);
    } catch (error) {
      console.log("Error loading data:", error);
    } finally {
      setLoading(false);
    }
  };

  const loadCategoryData = async (category) => {
    try {
      const meals = await MealAPI.filterByCategory(category);
      const transformedMeals = meals
        .map((meal) => MealAPI.transformMealData(meal))
        .filter((meal) => meal !== null);

      setRecipes(transformedMeals);
    } catch (error) {
      console.error("Error loading category meal data:", error);
      setRecipes([]);
    }
  };

  const handleCategorySelect = async (category) => {
    setSelectedCategory(category);
    console.log(category);
    await loadCategoryData(category);
  };
  return {
    handleCategorySelect,
    loadData,
    loadCategoryData,
    selectedCategory,
    recipes,
    categories,
    featuredRecipe,
    loading,
  };
};

export default useMeals;
