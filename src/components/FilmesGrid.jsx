import { Link } from "react-router-dom";
import { FaStar, FaHeart, FaRegHeart } from "react-icons/fa";
import { useFavoritos } from "../hooks/useFavoritos.js";

const imagesURL = import.meta.env.VITE_IMG;

const FilmesGrid = ({ filme, showLink = true }) => {
  const { addFavorite, removeFavorite, isFavorite } = useFavoritos();
  const favorite = isFavorite(filme.id);

  const handleFavorite = () => {
    if (favorite) {
      removeFavorite(filme.id);
    } else {
      addFavorite(filme);
    }
  };

  if (!filme) {
    return null;
  }

  return (
    <div className="Filme-card">
      
      <img src={imagesURL + filme.poster_path} alt={filme.title} />
      <h2>{filme.title}</h2>
      <p className="release-date">{filme.release_date?.split('-')[0]}</p>
      <p>
        <FaStar /> {filme.vote_average}
      </p>
      <div className="card-actions">
        {showLink && <Link to={`/filme/${filme.id}`}>Detalhes</Link>}
        <button onClick={handleFavorite} className="fav-btn">
          {favorite ? <FaHeart color="red" /> : <FaRegHeart />}
        </button>
      </div>
    </div>
  );
};

export default FilmesGrid;