import { useEffect, useState } from "react";

const LOCAL_KEY = "mealdb_favourites";

const loadFavouritesLocals = () => {
  try {
    const rawData = localStorage.getItem(LOCAL_KEY);
    return rawData ? JSON.parse(rawData) : [];
  } catch (err) {
    console.log("Failed to parse data from local storage", err);
    return [];
  }
};

export default function FavouritesBtn() {
  const [favourites, setfavourites] = useState(loadFavouritesLocals);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(favourites));
    } catch (err) {
      console.log("Failed to save favourites", err);
    }
  }, [favourites]);

  const Toggle = (meal) => {
    setfavourites((prev) => {
      const userFav = prev.some((prevMeal) => prevMeal.idMeal === meal.idMeal);
      return userFav
        ? prev.filter((prev) => prev.idMeal !== meal.idMeal)
        : [...prev, meal];
    });
  };
  const isFavourite = (id) => {
    return favourites.some((favMeal) => favMeal.idMeal === id.idMeal);
  };
  return { isFavourite, Toggle, favourites };
}
