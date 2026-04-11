import { useId, useState } from 'react';

function RegistrationForm() {
  const [person, setPerson] = useState({
    name: '',
    email: '',
    password: '',
    age: '',
    city: '',
  });
  const [result, setResult] = useState('');

  const nameId = useId();
  const emailId = useId();
  const passwordId = useId();
  const ageId = useId();
  const cityId = useId();

  function handleChange(e) {
    setPerson({
      ...person,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const submitText = `${person.name}, ${person.email}, ${person.password}, ${person.age}, ${person.city}`;
    setResult(submitText);
    console.log(submitText);
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            width: '200px',
            marginBottom: '20px',
          }}
        >
          <label htmlFor={nameId}>Имя</label>
          <input
            name="name"
            id={nameId}
            type="text"
            value={person.name}
            onChange={handleChange}
          ></input>

          <label htmlFor={emailId}>Email</label>
          <input
            name="email"
            id={emailId}
            type="email"
            value={person.email}
            onChange={handleChange}
          ></input>

          <label htmlFor={passwordId}>Пароль</label>
          <input
            name="password"
            id={passwordId}
            type="password"
            value={person.password}
            onChange={handleChange}
          ></input>

          <label htmlFor={ageId}>Возраст</label>
          <input
            name="age"
            id={ageId}
            type="number"
            value={person.age}
            onChange={handleChange}
          ></input>

          <label htmlFor={cityId}>Город</label>
          <input
            name="city"
            id={cityId}
            type="text"
            value={person.city}
            onChange={handleChange}
          ></input>
        </div>
        <button>Отправить</button>
      </form>
      {result && (
        <div>
          <p>Имя: {person.name}</p>
          <p>Email: {person.email}</p>
          <p>Возраст: {person.age}</p>
          <p>Город: {person.city}</p>
        </div>
      )}
    </>
  );
}

export default RegistrationForm;
