import './modal.css'

function Modal({title, children}) {
    return (
        <div className='modal-overlay'>
        <div className='modal'>
            <button className='modal__close'>x</button>
            <h3 className='modal__title'>{title}</h3>
            <div className='modal__text'>{children}</div>
        </div>
        </div>
    )
}

export default Modal