export const getCountries = () => {
  return fetch('https://countriesnow.space/api/v0.1/countries')
      .then((res) => {
          if (!res.ok) {
              throw new Error ('Ошибка')
          }
          return res.json()
      })
}