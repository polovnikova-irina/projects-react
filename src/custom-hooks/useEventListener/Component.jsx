import useEventListener from "./useEventListener.js";
import {useRef} from "react";

export default function Component10() {
    const buttonRef = useRef(null);

    useEventListener('click', () => console.log('Button clicked'), buttonRef, {
        once: true,
    });

    return (
        <div>
            <button ref={buttonRef}>Click me</button>
        </div>
    );
}