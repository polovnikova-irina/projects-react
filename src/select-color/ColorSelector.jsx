function ColorSelector({ color, setColor }) {
  return (
    <select value={color} onChange={(e) => setColor(e.target.value)}>
      <option value="">Цвет</option>
      <option value="green">Зеленый</option>
      <option value="black">Черный</option>
      <option value="red">Красный</option>
      <option value="yellow">Желтый</option>
    </select>
  );
}

export default ColorSelector;
