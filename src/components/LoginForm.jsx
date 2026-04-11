import { useId, useState } from 'react';

function LoginForm() {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [text, setText] = useState('');

  const loginId = useId();
  const passwordId = useId();

  function handleChangeLogin(e) {
    setLogin(e.target.value);
  }

  function handleChangePassword(e) {
    setPassword(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!login || !password) {
      setText('Пожалуйста, заполните все поля.');
    } else {
      setText(`Добро пожаловать, ${login}`);
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label htmlFor={loginId}>Логин</label>
        <input
          id={loginId}
          type="text"
          value={login}
          onChange={handleChangeLogin}
        ></input>

        <label htmlFor={passwordId}>Пароль</label>
        <input
          id={passwordId}
          type="password"
          value={password}
          onChange={handleChangePassword}
        ></input>

        <button>Отправить</button>
      </form>
      {text && <p>{text}</p>}
    </>
  );
}

export default LoginForm;
