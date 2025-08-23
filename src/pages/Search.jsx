// src/pages/Search.jsx
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import FilmesGrid from "../components/FilmesGrid";
import Loading from "../components/Loading";
import Paginacao from "../components/Paginacao";

const searchURL = import.meta.env.VITE_SEARCH;
const apiKey = import.meta.env.VITE_API_KEY;

import "./FilmesGrid.css";

const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q");

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const getSearchedMovies = async (url) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error("Filme não encontrado.");
      const data = await res.json();
      setMovies(data.results);
      setTotalPages(data.total_pages);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const searchWithQueryURL = `${searchURL}?${apiKey}&query=${query}&page=${page}`;
    getSearchedMovies(searchWithQueryURL);
  }, [query, page]);

  if (loading) return <Loading />;
  if (error) return <p className="error-message">{error}</p>;

  return (
    <div className="container">
      <h2 className="title">
        Resultados para: <span className="query-text">{query}</span>
      </h2>
      <div className="filmes-container">
        {movies.length > 0 ? (
          movies.map((filme) => <FilmesGrid key={filme.id} filme={filme} />)
        ) : (
          <p>Nenhum filme encontrado para "{query}".</p>
        )}
      </div>
      {movies.length > 0 && (
         <Paginacao
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}
    </div>
  );
};

export default Search;