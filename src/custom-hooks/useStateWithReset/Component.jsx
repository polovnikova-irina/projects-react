import useStateWithReset from "./useStateWithReset.js";

export default function Component5() {
    const [value, setValue, resetValue] = useStateWithReset(10);

    return (
        <div>
            <div>Value: {value}</div>
            <input onChange={(e) => setValue(e.target.value)} />
            <button onClick={resetValue}>reset</button>
        </div>
    );
}