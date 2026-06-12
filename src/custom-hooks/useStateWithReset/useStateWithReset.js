import {useState} from "react";

export default function useStateWithReset (initialValue) {
    const [state, setState] = useState(initialValue);

    const resetValue = () => {
        setState(initialValue);
    }

    return [state, setState, resetValue]
}