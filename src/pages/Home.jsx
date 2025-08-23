// src/pages/Home.jsx
import { useEffect, useState } from "react";
import FilmesGrid from "../components/FilmesGrid";
import Loading from "../components/Loading";
import Paginacao from "../components/Paginacao";

import "./FilmesGrid.css";

const moviesURL = import.meta.env.VITE_API;
const apiKey = import.meta.env.VITE_API_KEY;

const Home = () => {
  const [topMovies, setTopMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const getTopRatedMovies = async (url) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error("Falha ao carregar os filmes.");
      const data = await res.json();
      setTopMovies(data.results);
      setTotalPages(data.total_pages);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const topRatedUrl = `${moviesURL}top_rated?${apiKey}&page=${page}`;
    getTopRatedMovies(topRatedUrl);
  }, [page]);

  if (loading) return <Loading />;
  if (error) return <p className="error-message">{error}</p>;

  return (
    <div className="container">
      <h2 className="title">Melhores filmes:</h2>
      <div className="filmes-container">
        {topMovies.length > 0 &&
          topMovies.map((filme) => <FilmesGrid key={filme.id} filme={filme} />)}
      </div>
      <Paginacao
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  );
};

export default Home;