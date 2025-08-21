import { Link } from "react-router-dom";

import { FaStar } from "react-icons/fa";

const imagesURL = import.meta.env.VITE_IMG;

const FilmesGrid = ({ filme, showLink = true }) => {
  return (
    <div className="Filme-card">
      <img src={imagesURL + filme.poster_path} alt={filme.title} />
      <h2>{filme.title}</h2>
      <p>
        <FaStar /> {filme.vote_average}
      </p>
      {showLink && <Link to={`/filme/${filme.id}`}>Detalhes</Link>}
    </div>
  );
};

export default FilmesGrid;