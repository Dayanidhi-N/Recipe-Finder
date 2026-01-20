import { AddFavourites } from "../context/FavouriteContext";
import { AiFillHeart } from "react-icons/ai";
import MealCard from "../components/MealCard";
import { Link } from "react-router-dom";

const Favourites = () => {
  const { favourites } = AddFavourites();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-screen">
      {/* Page Header */}
      <div className="mb-14 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-[#4CB056] tracking-tight flex items-center justify-center gap-2">
          <AiFillHeart className="text-[#E8CF4D]" />
          Favourite Meals
        </h1>
        <p className="mt-3 text-lg text-gray-400 font-medium">
          Your personally saved recipes, all in one place
        </p>
        <div className="mt-5 flex justify-center">
          <span className="h-1 w-24 rounded-full bg-[#E8CF4D]" />
        </div>
      </div>

      {/* Content */}
      {favourites.length === 0 ? (
        <div className="text-center mt-20">
          <p className="text-gray-400 text-lg mb-3">
            No favourite recipes added yet.
          </p>
          <Link
            to="/"
            className="inline-block text-[#4CB056] font-medium underline underline-offset-4 hover:text-[#E8CF4D] transition-colors"
          >
            Explore Recipes →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
          {favourites.map((meal) => (
            <MealCard meal={meal} key={meal.idMeal} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favourites;
