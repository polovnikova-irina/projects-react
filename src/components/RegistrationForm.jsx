import { useId, useState } from 'react';

function RegistrationForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [age, setAge] = useState('');
  const [city, setCity] = useState('');
  const [result, setResult] = useState('');

  const nameId = useId();
  const emailId = useId();
  const passwordId = useId();
  const numberId = useId();
  const cityId = useId();

  function handleSubmit(e) {
    e.preventDefault();
    const submitText = `${name}, ${email}, ${password}, ${age}, ${city}`;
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
            id={nameId}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          ></input>

          <label htmlFor={emailId}>Email</label>
          <input
            id={emailId}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          ></input>

          <label htmlFor={passwordId}>Пароль</label>
          <input
            id={passwordId}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          ></input>

          <label htmlFor={numberId}>Возраст</label>
          <input
            id={numberId}
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          ></input>

          <label htmlFor={cityId}>Город</label>
          <input
            id={cityId}
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          ></input>
        </div>
        <button>Отправить</button>
      </form>
      {result && (
        <div>
          <p>Имя: {name}</p>
          <p>Email: {email}</p>
          <p>Возраст: {age}</p>
          <p>Город: {city}</p>
        </div>
      )}
    </>
  );
}

export default RegistrationForm;
