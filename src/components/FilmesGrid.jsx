// src/components/FilmesGrid.jsx
import { Link } from "react-router-dom";
import { FaStar, FaHeart, FaRegHeart } from "react-icons/fa";
// A importação deve ser exatamente como abaixo
import { useFavoritos } from "../hooks/useFavoritos.js";

const imagesURL = import.meta.env.VITE_IMG;

const FilmesGrid = ({ filme, showLink = true }) => {
  // A chamada da função também deve usar o nome correto
  const { addFavorite, removeFavorite, isFavorite } = useFavoritos();
  const favorite = isFavorite(filme.id);

  const handleFavorite = () => {
    if (favorite) {
      removeFavorite(filme.id);
    } else {
      addFavorite(filme);
    }
  };

  // ... resto do código JSX ...
  return (
    <div className="Filme-card">
        {/* ... */}
        <button onClick={handleFavorite} className="fav-btn">
          {favorite ? <FaHeart color="red" /> : <FaRegHeart />}
        </button>
      {/* ... */}
    </div>
  );
};

export default FilmesGrid;