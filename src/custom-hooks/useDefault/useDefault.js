import {useState} from "react";

export default function useDefault(defaultValue, initialValue) {
    const [state, setState] = useState(initialValue);

    const value = state === null || state === undefined ? defaultValue : state;

    return [value, setState];

}