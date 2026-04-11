import { useId, useState } from 'react';

function NameForm() {
  const id = useId();
  const [name, setName] = useState('');
  const [submittedName, setSubmittedName] = useState('');

  function handleChange(e) {
    setName(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmittedName(name);
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor={id}>Имя</label>
          <input id={id} value={name} onChange={handleChange}></input>
        </div>
        <button>Отправить</button>
      </form>
      {submittedName && <p>Привет, {submittedName}</p>}
      <p>{name}</p>
    </>
  );
}

export default NameForm;
