import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";
import { fetchMealsById } from "../api/mealdb";
import { AddFavourites } from "../context/FavouriteContext";
import FavouriteButton from "../components/FavouriteButton";

const MealDetails = () => {
  const [recipeDetails, setRecipeDetails] = useState(null);
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const { Toggle, isFavourite } = AddFavourites();

  useEffect(() => {
    setLoading(true);
    fetchMealsById(id)
      .then((res) => setRecipeDetails(res.data.meals?.[0] || null))
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (!recipeDetails)
    return (
      <p className="text-center text-2xl mt-20 text-gray-600">
        “Recipe not found”
      </p>
    );

  const ingredients = [];
  for (let i = 0; i <= 20; i++) {
    const ingred = recipeDetails[`strIngredient${i}`];
    const measure = recipeDetails[`strMeasure${i}`];
    if (ingred?.trim()) {
      ingredients.push(`${ingred}- ${measure}`);
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Title */}
      <div className="text-center mb-14">
        <h1 className="text-3xl md:text-4xl font-bold text-[#4CB056] tracking-tight">
          {recipeDetails.strMeal}
        </h1>
        <div className="mt-5 flex justify-center">
          <span className="h-1 w-24 rounded-full bg-[#E8CF4D]" />
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Image */}
        <div className="relative">
          <img
            src={recipeDetails.strMealThumb}
            alt={recipeDetails.strMeal}
            className="w-full rounded-2xl shadow-sm object-cover"
          />
          <div className="absolute top-4 right-4">
            <FavouriteButton
              meal={recipeDetails}
              onToggle={Toggle}
              isFav={isFavourite(recipeDetails)}
            />
          </div>
        </div>

        {/* Details */}
        <div className="space-y-8">
          {/* Tags */}
          <div className="flex flex-wrap gap-4">
            <span className="px-4 py-2 rounded-full text-sm font-semibold bg-green-100 text-[#4CB056]">
              {recipeDetails.strArea}
            </span>
            <span className="px-4 py-2 rounded-full text-sm font-semibold bg-yellow-100 text-[#E8CF4D]">
              {recipeDetails.strCategory}
            </span>
          </div>

          {/* Ingredients */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Ingredients
            </h2>
            <ul className="space-y-2 text-gray-600">
              {ingredients.map((item, index) => (
                <li key={index}>
                  <span className="font-medium">{index + 1}.</span> {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Youtube */}
          {recipeDetails.strYoutube && (
            <a
              href={recipeDetails.strYoutube}
              target="_blank"
              rel="noopener noreferrer"
              className="
              inline-block
              px-6 py-3
              rounded-full
              font-semibold
              text-white
              bg-red-600
              hover:bg-red-700
              transition-colors
            "
            >
              Watch Recipe Video
            </a>
          )}
        </div>
      </div>

      {/* Instructions */}
      <div className="mt-16 bg-white rounded-2xl shadow-sm p-8 md:p-10">
        <h3 className="text-2xl font-bold text-[#4CB056] mb-6">Instructions</h3>
        <p className="text-gray-700 leading-relaxed text-justify whitespace-pre-line">
          {recipeDetails.strInstructions}
        </p>
      </div>
    </div>
  );
};

export default MealDetails;
