import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import FilmesGrid from "./FilmesGrid";

const searchURL = import.meta.env.VITE_SEARCH;
const apiKey = import.meta.env.VITE_API_KEY;

import "./FilmesGrid.css";

const Search = () => {
  const [searchParams] = useSearchParams();

  const [movies, setMovies] = useState([]);
  const query = searchParams.get("q");

  const getSearchedMovies = async (url) => {
    const res = await fetch(url);
    const data = await res.json();
    setMovies(data.results);
  };

  useEffect(() => {
    const searchWithQueryURL = `${searchURL}?${apiKey}&query=${query}`;
    getSearchedMovies(searchWithQueryURL);
  }, [query]);

  return (
    <div className="container">
      <h2 className="title">
        Resultados para: <span className="query-text">{query}</span>
      </h2>
      <div className="filmes-container">
        {movies.length > 0 &&
          movies.map((filme) => <FilmesGrid key={filme.id} filme={filme} />)}
      </div>
    </div>
  );
};

export default Search;