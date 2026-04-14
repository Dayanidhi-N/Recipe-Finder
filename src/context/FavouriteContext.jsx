import { createContext, useContext, useEffect, useState } from "react";

const FavouriteContext = createContext();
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

export const FavouriteProvider = ({ children }) => {

  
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
  const isFavourite = (meal) => {
    return favourites.some((favMeal) => favMeal.idMeal === meal.idMeal);
  };
  return (
    <FavouriteContext.Provider value={{ favourites, Toggle, isFavourite }}>
      {children}
    </FavouriteContext.Provider>
  );
};

export const AddFavourites = () => {
  const favContext = useContext(FavouriteContext);
  if (!favContext) {
    throw new Error("something wrong with FavouriteContext");
  }
  return favContext;
};
