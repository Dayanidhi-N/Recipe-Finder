import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";

const FavouriteButton = ({ isFav, onToggle, meal }) => {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onToggle(meal);
      }}
      className={`
        absolute top-2 right-2
        flex items-center justify-center
        w-9 h-9
        rounded-full
         cursor-pointer
        border border-white/60
        backdrop-blur-sm
        transition-all duration-200
        ${
          isFav
            ? "bg-[#4CB056] text-white scale-105"
            : "bg-white/80 text-gray-600 hover:bg-white hover:text-[#4CB056]"
        }
        hover:scale-110
        active:scale-95
      `}
      aria-label="Add to favourites"
    >
      {isFav ? <AiFillHeart size={18} /> : <AiOutlineHeart size={18} />}
    </button>
  );
};

export default FavouriteButton;
