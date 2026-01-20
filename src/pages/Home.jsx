import React, { useEffect, useState } from "react";
import LoadingSpinner from "../components/LoadingSpinner";
import { fetchCategories } from "../api/mealdb";
import { Link } from "react-router-dom";

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories()
      .then((res) => setCategories(res.data.categories))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-3xl md:text-4xl font-bold text-[#4CB056] tracking-tight">
          Find Your Favorite Recipes
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-400 font-medium">
          Explore categories and discover delicious meals from around the world.
        </p>
        <div className="mt-5 flex justify-center">
          <span className="h-1 w-24 rounded-full bg-[#E8CF4D]" />
        </div>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
        {categories.map((cat) => (
          <Link
            to={`/category/${cat.strCategory}`}
            key={cat.idCategory}
            className="group"
          >
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
              <img
                src={cat.strCategoryThumb}
                alt={cat.strCategory}
                className="w-full h-44 sm:h-52 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <p className="text-center text-[#4CB056] font-semibold text-base mt-3 mb-4 hover:text-[#E8CF4D] transition-colors">
                {cat.strCategory}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;
