import useMap from "./useMap.js";
import {Fragment} from "react";

export default function Component12() {
    const { map, set, setAll, reset, remove } = useMap([['key', '🆕']]);

    return (
        <div>
            <button onClick={() => set(String(Date.now()), '📦')}>Add</button>
            <button
                onClick={() =>
                    setAll([
                        ['hello', '👋'],
                        ['data', '📦'],
                    ])
                }>
                Set new data
            </button>
            <button onClick={reset}>Reset</button>
            <button onClick={() => (remove('hello'))} disabled={!map.get('hello')}>
                Remove "hello"
            </button>
            <pre>
        Map (
                {Array.from(map.entries()).map(([key, value]) => (
                    <Fragment key={key}>{`\n  ${key}: ${value}`}
                    </Fragment>
                ))}
                <br />)
      </pre>
        </div>
    );
}