import {useState} from "react";

function Counter() {
    const [count, setCount] = useState(0);

    function handleIncrease() {
        setCount(count + 1);
    }

    function handleDecrease() {
        setCount(count - 1);
    }

    return(
        <div>
            <button onClick={handleIncrease}>+1</button>
            <button onClick={handleDecrease}>-1</button>
            <p>{count}</p>
        </div>
    )
}

export default Counter