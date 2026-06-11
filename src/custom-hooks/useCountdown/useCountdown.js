import {useRef, useState} from "react";

export default function useCountdown({countStart, countStop = 0, intervalMs = 1000, isIncrement = false}) {
    const [count, setCount] = useState(countStart);
    const timerRef = useRef(null);

    const start = () => {
        if (timerRef.current) {
            return;
        }

        const timerId = setInterval(() => {
            setCount((prev) => {

                const next = isIncrement ? prev + 1 : prev - 1;

                const shouldStop = isIncrement
                    ? next >= countStop
                    : next <= countStop;

                if (shouldStop) {
                    clearInterval(timerRef.current);
                    timerRef.current = null;
                    return countStop;
                }

                return next;
            });
        }, intervalMs);

        timerRef.current = timerId;
    };

    const stop = () => {
        if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
    }

    const reset = () => {
        stop();
        setCount(countStart);
    }


    return {count, start, stop, reset}
}