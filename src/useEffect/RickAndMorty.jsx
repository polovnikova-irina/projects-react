import { useEffect, useState } from 'react';
import './ rick-and-morty.css';

function RickAndMorty() {
  const [text, setText] = useState('');
  const [cards, setCards] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [page, setPage] = useState(0);
  const [characterInfo, setCharacterInfo] = useState(null);

  useEffect(() => {
    const trimmedText = text.trim();

    if (!trimmedText) {
      setCards(null);
      setError('');
      setPage(0);
      setCharacterInfo(null);
      return;
    }

    const timerId = setTimeout(() => {
      loadCharacters(trimmedText, 1);
    }, 400);

    return () => {
      clearTimeout(timerId);
    };
  }, [text]);

  const fetchCharacters = async (name, pageNumber) => {
    const response = await fetch(
      `https://rickandmortyapi.com/api/character/?name=${name}&page=${pageNumber}`,
    );

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('Нет результатов');
      }
      throw new Error('Ошибка. Повторите попытку снова');
    }

    return response.json();
  };

  const loadCharacters = async (name, pageNumber) => {
    try {
      setIsLoading(true);
      setError('');
      setCharacterInfo(null);

      const data = await fetchCharacters(name, pageNumber);

      setCards(data);
      setPage(pageNumber);
    } catch (e) {
      setError(e.message);
      setCards(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    setText(e.target.value);
  };

  const handlePrevPage = async () => {
    if (cards.info.prev === null) {
      return;
    }

    loadCharacters(text, page - 1);
  };

  const handleNextPage = async () => {
    if (cards.info.next === null) {
      return;
    }

    loadCharacters(text, page + 1);
  };

  const handleCardClick = (e) => {
    setCharacterInfo(null);
    const li = e.target.closest('li');
    if (!li) {
      return;
    }
    const id = Number(li.dataset.characterId);
    const info = cards.results.find((card) => card.id === id);
    setCharacterInfo(info);
  };

  return (
    <div>
      <h1>Поиск Rick & Morty </h1>
      <input value={text} onChange={handleChange}></input>

      {cards && (
        <div className="pagination">
          <button className="pagination__button" onClick={handlePrevPage}>
            Назад
          </button>
          <p className="pagination__text">
            Страница {page} из {cards.info.pages}
          </p>
          <button className="pagination__button" onClick={handleNextPage}>
            Вперед
          </button>
        </div>
      )}
      {error && <p>{error}</p>}

      {isLoading && <p>Загрузка...</p>}
      {cards && (
        <ul className="characters" onClick={handleCardClick}>
          {cards.results.map((card) => (
            <li className="character-card" key={card.id} data-character-id={card.id}>
              <img className="character-card__image" src={card.image} alt="картинка" />
              <p className="character-card__name">{card.name}</p>
            </li>
          ))}
        </ul>
      )}
      {characterInfo && <pre>{JSON.stringify(characterInfo, null, 2)}</pre>}
    </div>
  );
}

export default RickAndMorty;
