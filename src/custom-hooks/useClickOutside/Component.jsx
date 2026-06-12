import {useRef} from "react";
import useClickOutside from "./useClickOutside.js";

export default function Component8() {
    const target = useRef(null);
    useClickOutside(target, ()  => console.log('Clicked outside'));

    return (
        <div>
            <div ref={target}>Click outside me</div>
            <div>Maybe here?</div>
        </div>
    );
}