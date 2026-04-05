import {useState} from "react";

function TimeoutCount() {
    const [count, setCount] = useState(0);

    function handleClick() {
        setTimeout(() => {
            setCount(prevCount => prevCount + 1);
        }, 3000)
    }

    return(
        <>
            <button onClick={handleClick}>Кнопка</button>
            <p>{count}</p>
        </>
    )
}

export default TimeoutCount