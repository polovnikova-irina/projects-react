import {useState} from "react";
import './color-switcher.css'

function ColorSwitcher() {
    const [color, setColor] = useState('red');

    function switchColor() {
        setColor(color === 'red' ? 'yellow' : 'red');
    }

    return(
        <div>
            <div className={`block ${color}`}></div>
            <button onClick={switchColor}>Изменить цвет</button>
        </div>
    )
}

export default ColorSwitcher