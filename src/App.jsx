import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import CategoryMeals from "./pages/CategoryMeals";
import MealDetails from "./pages/MealDetails";
import Favourites from "./pages/Favourites";
import SearchResult from "./pages/SearchResult";
import NotFound from "./pages/NotFound";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { FavouriteProvider } from "./context/FavouriteContext";

const App = () => {
  return (
    <BrowserRouter>
      <FavouriteProvider>
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path={"/category/:category"} element={<CategoryMeals />} />
            <Route path={"/meal/:id"} element={<MealDetails />} />
            <Route path={"/favourites"} element={<Favourites />} />
            <Route path={"/search"} element={<SearchResult />} />
            <Route path={"*"} element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </FavouriteProvider>
    </BrowserRouter>
  );
};

export default App;
