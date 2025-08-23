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
const imagesURL = import.meta.env.VITE_IMG; 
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
        console.error(err);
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
    <div className="filme-page-container">
      {filme && (
        <div className="filme-content">
          <div className="filme-poster">
            <img src={imagesURL + filme.poster_path} alt={filme.title} />
          </div>

          <div className="filme-details">
            <h1>{filme.title}</h1>
            <p className="tagline">{filme.tagline}</p>

            <div className="info-section">
              <h3><BsFillFileEarmarkTextFill /> Sinopse</h3>
              <p>{filme.overview}</p>
            </div>
            
            <div className="details-grid">
              <div className="info">
                <h3><BsWallet2 /> Orçamento:</h3>
                <p>{filme.budget > 0 ? formatCurrency(filme.budget) : "Não informado"}</p>
              </div>
              <div className="info">
                <h3><BsGraphUp /> Receita:</h3>
                <p>{filme.revenue > 0 ? formatCurrency(filme.revenue) : "Não informado"}</p>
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
            </div>

            {credits && credits.cast.length > 0 && (
              <div className="info-section">
                <h3>Elenco Principal</h3>
                <div className="cast-container">
                  {credits.cast.slice(0, 5).map(actor => (
                    <div key={actor.cast_id} className="actor-card">
                      <p><strong>{actor.name}</strong></p>
                      <p className="character-name">{actor.character}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Filme;