function TaskForm({ value, onChange, disabled }) {
  return (
    <div className="tasks__add">
      <input
        className="tasks__input"
        value={value}
        onChange={onChange}
        placeholder="Добавить новую задачу..."
      />

      <button className="tasks__add-button" type="submit" disabled={disabled}>
        +
      </button>
    </div>
  );
}

export default TaskForm;
