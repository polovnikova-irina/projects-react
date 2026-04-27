import './modal.css';

function Modal({ title, isOpen, onClose, children }) {
  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          onClose();
        }
      }}
    >
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal__btn-close" onClick={onClose}>
          x
        </button>
        <h3 className="modal__title">{title}</h3>
        <div className="modal__text">{children}</div>
      </div>
    </div>
  );
}

export default Modal;
