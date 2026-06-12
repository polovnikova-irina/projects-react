import useBoolean from "./useBoolean.js";

export default function Component1() {
    const { value, setTrue, setFalse } = useBoolean();

    return (
        <div>
            <p>{value ? "enabled" : "disabled"}</p>

            <button onClick={setTrue}>Enable</button>
            <button onClick={setFalse}>Disable</button>
        </div>
    );
}