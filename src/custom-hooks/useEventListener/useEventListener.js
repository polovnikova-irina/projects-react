import { useEffect, useRef } from "react";

export default function useEventListener(type, handler, target, options) {
    const handlerRef = useRef(handler);

    handlerRef.current = handler;

    useEffect(() => {
        const element = target ? target.current : window;

        if (!element) {
            return;
        }

        const listener = (event) => {
            handlerRef.current(event);
        };

        element.addEventListener(type, listener, options);

        return () => {
            element.removeEventListener(type, listener, options);
        };
    }, [type, target, options]);
}