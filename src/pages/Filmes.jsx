// src/pages/Filmes.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  BsGraphUp,
  BsWallet2,
  BsHourglassSplit,
  BsFillFileEarmarkTextFill,
} from "react-icons/bs";

import FilmesGrid from "../components/FilmesGrid";
import Loading from "../components/Loading";

import "./filme.css";

const moviesURL = import.meta.env.VITE_API;
const apiKey = import.meta.env.VITE_API_KEY;

const Filme = () => {
  const { id } = useParams();
  const [filme, setFilme] = useState(null);
  const [credits, setCredits] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getFilme = async (url) => {
    try {
      const res = await fetch(url);
      if(!res.ok) throw new Error("Filme não encontrado.");
      const data = await res.json();
      setFilme(data);
    } catch(err) {
      setError(err.message);
    }
  };

  const getCredits = async (url) => {
    try {
        const res = await fetch(url);
        if(!res.ok) throw new Error("Não foi possível carregar os créditos.");
        const data = await res.json();
        setCredits(data);
    } catch(err) {
        console.error(err); // Log a's error to the console
    }
  };


  useEffect(() => {
    const fetchData = async () => {
        setLoading(true);
        setError(null);

        const filmeUrl = `${moviesURL}${id}?${apiKey}`;
        const creditsUrl = `${moviesURL}${id}/credits?${apiKey}`;

        await Promise.all([getFilme(filmeUrl), getCredits(creditsUrl)]);

        setLoading(false);
    }

    fetchData();
  }, [id]);

  const formatCurrency = (number) => {
    return number.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
    });
  };
  
  const director = credits?.crew.find(member => member.job === 'Director');

  if (loading) return <Loading />;
  if (error) return <p className="error-message">{error}</p>;

  return (
    <div className="filme-page">
      {filme && (
        <>
          <FilmesGrid filme={filme} showLink={false} />
          <p className="tagline">{filme.tagline}</p>
          <div className="info">
            <h3><BsWallet2 /> Orçamento:</h3>
            <p>{formatCurrency(filme.budget)}</p>
          </div>
          <div className="info">
            <h3><BsGraphUp /> Receita:</h3>
            <p>{formatCurrency(filme.revenue)}</p>
          </div>
          <div className="info">
            <h3><BsHourglassSplit /> Duração:</h3>
            <p>{filme.runtime} minutos</p>
          </div>
          {director && (
            <div className="info">
                <h3>Diretor:</h3>
                <p>{director.name}</p>
            </div>
          )}
          <div className="info description">
            <h3><BsFillFileEarmarkTextFill /> Descrição:</h3>
            <p>{filme.overview}</p>
          </div>
          {credits && (
            <div className="info-cast">
                <h3>Elenco:</h3>
                <div className="cast-container">
                    {credits.cast.slice(0, 5).map(actor => (
                        <div key={actor.cast_id} className="actor-card">
                            <p><strong>{actor.name}</strong></p>
                            <p>{actor.character}</p>
                        </div>
                    ))}
                </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Filme;