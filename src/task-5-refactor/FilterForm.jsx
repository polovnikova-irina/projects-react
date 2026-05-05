// FilterForm.jsx
function FilterForm({ minAge, setMinAge }) {
  return (
    <div>
      <label>
        Минимальный возраст:
        <input
          type="number"
          value={minAge}
          onChange={(e) => setMinAge(Number(e.target.value))}
        />
      </label>
    </div>
  );
}

export default FilterForm;
