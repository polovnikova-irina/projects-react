import './modal.css';

function Modal({
  name,
  description,
  handleChangeName,
  handleChangeDescription,
  handleSave,
  handleCancel,
}) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <button type="button" className="modal__close" onClick={handleCancel}>
          ×
        </button>

        <p className="modal__title">Редактировать задачу</p>

        <label className="modal__label">
          Название
          <input
            className="modal__input"
            placeholder="Моя задача"
            value={name}
            onChange={handleChangeName}
          />
        </label>

        <label className="modal__label">
          Описание
          <textarea
            className="modal__textarea"
            placeholder="Добавьте описание задачи..."
            value={description}
            onChange={handleChangeDescription}
          />
        </label>

        <div className="modal__actions">
          <button
            className="modal__button modal__button--cancel"
            type="button"
            onClick={handleCancel}
          >
            Отмена
          </button>

          <button className="modal__button modal__button--save" type="button" onClick={handleSave}>
            Сохранить
          </button>
        </div>
      </div>
    </div>
  );
}

export default Modal;
