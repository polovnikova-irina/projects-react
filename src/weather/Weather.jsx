import {useEffect, useState} from "react";
import {WEATHER_CODES} from "./constants/weatherCodes.js";
import Card from "./Card.jsx";
import {getCity, getWeather} from "./api/weatherApi.js";
import './Weather.css';

const FIVE_MINUTES = 5 * 60 * 1000;

function Weather() {
    const [cityName, setCityName] = useState('');
    const [error, setError] = useState('');
    const [cities, setCities] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const intervalId = setInterval(() => {
            updateAll();
        }, FIVE_MINUTES);

        return () => {
            clearInterval(intervalId)
        }
    }, [cities])

    const handleChange = (e) => {
        const value = e.target.value;

        if (!value.trim()) {
            setError('');
        }

        setCityName(value);
    }

    const handleAdd = async (e) => {
        e.preventDefault();
        try {
            const place = await getCity(cityName);

            const foundCity = cities.some((city) => city.id === place.id)
            if (foundCity) {
                throw new Error('Город уже отслеживается');
            }

            const weatherData = await getWeather(place.latitude, place.longitude);

            const cityData = {
                id: place.id,
                name: place.name,
                temperature: weatherData.current.temperature_2m,
                weatherCode: weatherData.current.weather_code,
                latitude: place.latitude,
                longitude: place.longitude,
            }
            setCities((prev) => ([...prev, cityData]));
            setCityName('');
            setError('');
        } catch (e) {
            setError(e.message)
        }
    }

    const handleDelete = (id) => {
        const card = cities.filter((city) => (city.id !== id));
        setCities(card);

    }

    const updateAll = async () => {
        try {
            if (!cities.length) {
                return;
            }
            setIsLoading(true);
            const updatedCities = await Promise.all(cities.map(async (c) => {
                const weatherData = await getWeather(c.latitude, c.longitude);
                return {
                    ...c,
                    temperature: weatherData.current.temperature_2m,
                    weatherCode: weatherData.current.weather_code,
                }

            }));

            setCities(updatedCities);
            setError('');
        } catch (e) {
            setError(e.message)
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <>
            <h1 className="weather__title">Прогноз погоды</h1>

            <p className="weather__subtitle">
                Добавляйте города и отслеживайте текущую погоду
            </p>

            <form className="weather__form" onSubmit={handleAdd}>
                <input
                    className="weather__input"
                    value={cityName}
                    onChange={handleChange}
                    placeholder="Введите название города..."
                />

                <button
                    className="weather__add-button"
                    disabled={!cityName.trim()}
                >
                    + Добавить
                </button>
            </form>

            {error && <p className="weather__error">{error}</p>}

            {cities.length > 0 ? (
                <>
                    <div className="weather__toolbar">
                        <p>Отслеживается городов: {cities.length}</p>

                        <button
                            className="weather__refresh-button"
                            onClick={updateAll}
                        >
                            Обновить всё
                        </button>
                    </div>

                    <ul className="weather__list">
                        {cities.map((city) => {
                            const currentWeather = WEATHER_CODES[city.weatherCode];

                            return (
                                <Card
                                    key={city.id}
                                    city={city}
                                    currentWeather={currentWeather}
                                    onDelete={() => handleDelete(city.id)}
                                    isLoading={isLoading}
                                />
                            );
                        })}
                    </ul>

                    <p className="weather__hint">
                        Автоматическое обновление каждые 5 минут
                    </p>
                </>
            ) : (
                <div className="weather__empty">
                    Добавьте первый город, чтобы начать отслеживание погоды
                </div>
            )}
        </>
    )
}

export default Weather