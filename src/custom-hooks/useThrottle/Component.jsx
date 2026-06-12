import useThrottle from "./useThrottle.js";
import {useState} from "react";

export default function Component15() {
    const [position, setPosition] = useState([0, 0]);
    const throttledPosition = useThrottle(position, 3000);

    return (
        <div
            style={{
                position: 'fixed',
                top: throttledPosition[0],
                left: throttledPosition[1],
                width: "40px",
                height: "40px",
                background: "red",
            }}
            onMouseMove={(e) => setPosition([e.clientY, e.clientX])}
        />
    );
}
