import {useState} from "react";

export default function useMap(defaultValue) {

    const [map, setMap] = useState(new Map(defaultValue))

    const set = (key, value) => {
        setMap((prev) => {
            const newMap = new Map(prev);

            newMap.set(key, value);

            return newMap;
        })
    }

    const setAll = (entries) => {
        setMap(new Map(entries));
    };

    const remove = (key) => {
        setMap((prev) => {
            const newMap = new Map(prev);

            newMap.delete(key);

            return newMap;
        })
    }

    const reset = () => {
        setMap(new Map());
    }

    return {
        map,
        set,
        setAll,
        remove,
        reset
    }
}
