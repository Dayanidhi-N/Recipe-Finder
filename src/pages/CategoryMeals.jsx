import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";
import { fetchMealsByCategory } from "../api/mealdb";
import MealCard from "../components/MealCard";

const CategoryMeals = () => {
  const [mealType, setMealType] = useState([]);
  const { category } = useParams();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchMealsByCategory(category)
      .then((res) => {
        setMealType(res.data.meals || []);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [category]);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page Header */}
      <div className="mb-14 text-center">
        <h1 className="text-3xl md:text-4xl font-bold capitalize text-[#4CB056] tracking-tight">
          {category} Recipes
        </h1>
        <p className="mt-3 text-lg text-gray-400 font-medium">
          Explore delicious {category.toLowerCase()} meals curated for you
        </p>
        <div className="mt-5 flex justify-center">
          <span className="h-1 w-24 rounded-full bg-[#E8CF4D]" />
        </div>
      </div>

      {/* Content */}
      {mealType.length === 0 ? (
        <p className="text-center text-gray-400 text-lg">“Recipe not found”</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
          {mealType.map((meal) => (
            <MealCard meal={meal} key={meal.idMeal} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryMeals;
