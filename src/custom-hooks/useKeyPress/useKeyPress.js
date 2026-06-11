import {useEffect, useRef } from "react";

export default function useKeyPress(key, callback, options = {}) {
    const ref = useRef(callback);

    ref.current = callback;

    useEffect(() => {
        const element = options.target?.current ?? window;
        const eventType = options.event ?? 'keydown';

        const listener = (e) => {
            if (e.key === key) {
                ref.current(e);
            }
        }

        element.addEventListener(eventType, listener);

        return () => {
            element.removeEventListener(eventType, listener);
        }
    }, [key, options.target, options.event]);


}
