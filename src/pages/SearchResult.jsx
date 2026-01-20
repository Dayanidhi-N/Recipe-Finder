import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";
import { SearchMeals } from "../api/mealdb";
import MealCard from "../components/MealCard";

const SearchResult = () => {
  const [searchRecipe, setSearchRecipe] = useState([]);
  const [searchParam] = useSearchParams();
  const query = searchParam.get("q") || "";
  const [loading, setLoading] = useState(true);

  const searchDetails = async () => {
    try {
      setLoading(true);
      const searchQuery = await SearchMeals(query);
      setSearchRecipe(searchQuery.meals || []);
    } catch (err) {
      console.log("searched recipe not found", err);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (!query) {
      setSearchRecipe([]);
      setLoading(false);
      return;
    }
    searchDetails();
  }, [query]);

  if (loading) return <LoadingSpinner />;
  if (searchRecipe.length === 0)
    return (
      <p className="text-center text-2xl mt-20 text-gray-600">
        “Recipe not found”
      </p>
    );

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-3xl font-semibold mb-6">
        Search results for"{query}"
      </h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
        {searchRecipe.map((recipes) => (
          <MealCard meal={recipes} key={recipes.idMeal} />
        ))}
      </div>
    </div>
  );
};

export default SearchResult;
