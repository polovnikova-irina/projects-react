import { useId, useState } from 'react';

function ColorForm() {
  const [value, setValue] = useState('');

  const selectId = useId();

  function handleChange(e) {
    setValue(e.target.value);
  }

  return (
    <>
      <form>
        <label htmlFor={selectId}>Цвет</label>
        <select id={selectId} value={value} onChange={handleChange}>
          <option value="">Цвет</option>
          <option value="Красный">Красный</option>
          <option value="Синий">Синий</option>
          <option value="Зеленый">Зеленый</option>
        </select>
      </form>
      {value && <p>Ваш любимый цвет - {value}</p>}
    </>
  );
}

export default ColorForm;
