import {useEffect, useRef, useState} from "react";

export default function useThrottle(value, interval = 500) {
    const [throttledValue, setThrottledValue] = useState(value);

    const timerRef = useRef(null);
    const lastUpdatedRef = useRef(Date.now());

    useEffect(() => {
        const now = Date.now();
        const timeSinceLastUpdate = now - lastUpdatedRef.current;

        if (timeSinceLastUpdate >= interval) {
            setThrottledValue(value);
            lastUpdatedRef.current = now;
            return;
        }

        const delay = interval - timeSinceLastUpdate;

        timerRef.current = setTimeout(() => {
            setThrottledValue(value);
            lastUpdatedRef.current = Date.now();
            timerRef.current = null;
        }, delay);

        return () => {
            clearTimeout(timerRef.current);
        };
    }, [value, interval]);

    return throttledValue;
}
