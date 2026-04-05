import {useState} from "react";

function CounterWithLog() {
    const [count, setCount] = useState(0);
    const [log, setLog] = useState([]);

    function handleClick() {
        const newCount = count + 1;
        setCount(newCount);
        setLog(prevLog => [...prevLog, `Новое значение: ${newCount}`]);
    }

    return(
        <>
            <button onClick={handleClick}>Новое значение</button>
            {log.map((item) => (
               <p>{item}</p>
            ))}
        </>
    )
}

export default CounterWithLog