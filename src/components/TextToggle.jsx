import {useState} from "react";

function TextToggle() {
    const [text, setText] = useState('Первый текст');

    function handleToggle() {
        setText(text === 'Первый текст' ? 'Второй текст' : 'Первый текст')
    }

    return(
        <>
            <p>{text}</p>
            <button onClick={handleToggle}>Поменять текст</button>
        </>
    )
}

export default TextToggle