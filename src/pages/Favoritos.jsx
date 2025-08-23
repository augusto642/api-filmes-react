import FilmesGrid from "../components/FilmesGrid";
import { useFavoritos } from "../hooks/useFavoritos";
import "./FilmesGrid.css";

const Favoritos = () => {
  const { favorites } = useFavoritos();

  return (
    <div className="container">
      <h2 className="title">Meus Filmes Favoritos:</h2>
      <div className="filmes-container">
        {favorites.length > 0 ? (
          favorites.map((filme) => <FilmesGrid key={filme.id} filme={filme} />)
        ) : (
          <p>Você ainda não tem filmes favoritos.</p>
        )}
      </div>
    </div>
  );
};

export default Favoritos;