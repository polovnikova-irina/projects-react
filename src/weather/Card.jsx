import './Card.css';
import Trash from "./images/Trash.png";

function Card({city, currentWeather, onDelete, isLoading}) {
    return (
        <li className="weather-card">
            <div className="weather-card__header">
                <p className="weather-card__name">{city.name}</p>
                <button className="weather-card__delete" onClick={onDelete}>
                    <img src={Trash} alt="Удалить" />
                </button>
            </div>

            {isLoading ? (
                <p className="weather-card__loading">Загружаем...</p>
            ) : (
                <div className="weather-card__weather">
                    <p className="weather-card__icon">{currentWeather.icon}</p>

                    <div>
                        <p className="weather-card__temperature">
                            {city.temperature}°C
                        </p>

                        <p className="weather-card__description">
                            {currentWeather.text}
                        </p>
                    </div>
                </div>
            )}
        </li>
    );
}

export default Card