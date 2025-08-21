import { useEffect, useState } from "react";
import FilmesGrid from "./FilmesGrid";

import "./FilmesGrid.css";

const moviesURL = import.meta.env.VITE_API;
const apiKey = import.meta.env.VITE_API_KEY;

const Home = () => {
  const [topMovies, setTopMovies] = useState([]);

  const getTopRatedMovies = async (url) => {
    const res = await fetch(url);
    const data = await res.json();
    setTopMovies(data.results);
  };

  useEffect(() => {
    const topRatedUrl = `${moviesURL}top_rated?${apiKey}`;
    console.log(topRatedUrl);
    getTopRatedMovies(topRatedUrl);
  }, []);

  console.log(topMovies);

  return (
    <div className="container">
      <h2 className="title">Melhores filmes:</h2>
      <div className="filmes-container">
        {topMovies.length > 0 &&
          topMovies.map((filme) => <FilmesGrid key={filme.id} filme={filme} />)}
      </div>
    </div>
  );
};

export default Home;