import {useEffect} from "react";

export default function useClickOutside(ref, handler, eventType = 'mousedown', eventOptions) {

    useEffect(() => {
        const listener = (event) => {
            if (!ref.current) return;

            if (ref.current.contains(event.target)) {
                 return;
            }

            handler(event);
        }

        document.addEventListener(eventType, listener, eventOptions);

        return() => {
            document.removeEventListener(eventType, listener, eventOptions);
        }
    }, [ref, handler, eventType, eventOptions]);
}