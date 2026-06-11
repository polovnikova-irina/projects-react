import {useEffect, useRef} from "react";

export default function usePrevious (argument) {
    const ref = useRef();

    useEffect(() => {
        ref.current = argument;
    }, [argument]);

    return ref.current;
}