import './memory-game.css';
import { useState } from 'react';
import shuffle from 'lodash/shuffle';

const IMAGES = [
  'https://images.unsplash.com/photo-1626808642875-0aa545482dfb',
  'https://images.unsplash.com/photo-1546842931-886c185b4c8c',
  'https://images.unsplash.com/photo-1520763185298-1b434c919102',
  'https://images.unsplash.com/photo-1442458017215-285b83f65851',
  'https://images.unsplash.com/photo-1496483648148-47c686dc86a8',
  'https://images.unsplash.com/photo-1591181520189-abcb0735c65d',
];
const double = [...IMAGES, ...IMAGES];
const shuffledCards = shuffle(double);

function MemoryGame() {
  const [openedIds, setOpenedIds] = useState([]);
  const [matchedIds, setMatchedIds] = useState([]);

  const cards = shuffledCards.map((image, index) => ({
    id: index,
    image,
  }));

  const handleClick = (id) => {
    if (openedIds.length < 2 && !openedIds.includes(id) && !matchedIds.includes(id)) {
      const nextOpenedIds = [...openedIds, id];

      setOpenedIds(nextOpenedIds);

      if (nextOpenedIds.length < 2) {
        return;
      }

      const [firstId, secondId] = nextOpenedIds;

      const firstCard = cards.find((card) => firstId === card.id);
      const secondCard = cards.find((card) => secondId === card.id);

      if (firstCard.image === secondCard.image) {
        setMatchedIds((prev) => [...prev, firstCard.id, secondCard.id]);
        setOpenedIds([]);
      } else {
        setTimeout(() => {
          setOpenedIds([]);
        }, 1000);
      }
    }
  };

  return (
    <>
      <h1 className="title">Memory Game</h1>

      <ul className="cards">
        {cards.map(({ id, image }) => (
          <li key={id} onClick={() => handleClick(id)}>
            {openedIds.includes(id) || matchedIds.includes(id) ? (
              <img className="img" src={image} />
            ) : (
              <div className="block"></div>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}

export default MemoryGame;
