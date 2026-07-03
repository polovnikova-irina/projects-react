export async function getCity(cityName) {
    const placeRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1&language=ru`);
    if (!placeRes.ok) {
        throw new Error('Не удалось загрузить данные о городе');
    }
    const placeData = await placeRes.json();

    if (!placeData.results?.length) {
        throw new Error('Город не найден');
    }

    const place = placeData.results[0];

    return place;
}

export async function getWeather(latitude, longitude) {
    const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code`);

    if (!weatherRes.ok) {
        throw new Error('Не удалось загрузить погоду')
    }

    const weatherData = await weatherRes.json();

    return weatherData;
}