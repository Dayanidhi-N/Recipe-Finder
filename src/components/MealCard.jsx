import { Link } from "react-router-dom";
import FavouriteButton from "./FavouriteButton";
import { AddFavourites } from "../context/FavouriteContext";

const MealCard = ({ meal }) => {
  const { Toggle, isFavourite } = AddFavourites();
  const isFav = isFavourite(meal);
  return (
    <div title={meal.strMeal} className="relative">
      <FavouriteButton onToggle={Toggle} isFav={isFav} meal={meal} />
      <Link
        to={`/meal/${meal.idMeal}`}
        className="block rounded overflow-hidden shadow hover:shadow-lg transition"
      >
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="w-full h-48 object-cover"
        />
        <div className="p-3 text-center">
          <p className="font-medium text-gray-800 truncate">{meal.strMeal}</p>
        </div>
      </Link>
    </div>
  );
};

export default MealCard;
