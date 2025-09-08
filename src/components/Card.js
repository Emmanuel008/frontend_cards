import React, { useEffect, useState } from 'react';
import { api } from '../api';

function CardItem({ imageUrl, title, description, link }) {
  return (
    <div className="card card-hero">
      <img className="card-hero-img" src={imageUrl} alt={title} />
      <div className="card-body">
        <h2 className="card-title-lg">{title}</h2>
        <p className="card-subtitle">{description}</p>
        <div className="card-actions">
          <a className="btn btn-primary" href={link} target="_blank" rel="noreferrer">Read More</a>
        </div>
      </div>
    </div>
  );
}

function useCards() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    api
      .getCards()
      .then((data) => {
        if (mounted) setCards(data);
      })
      .catch((e) => mounted && setError(e.message || 'Failed to load'))
      .finally(() => mounted && setLoading(false));
    return () => {
      mounted = false;
    };
  }, []);

  return { cards, loading, error };
}

function Card() {
  const { cards, loading, error } = useCards();
  if (loading) return <div className="cards-grid">Loading...</div>;
  if (error) return <div className="cards-grid">{error}</div>;
  return (
    <div className="cards-grid">
      {cards.map((c) => (
        <CardItem key={c.id} imageUrl={c.imageUrl} title={c.title} description={c.description} link={c.link} />
      ))}
    </div>
  );
}

export default Card;


