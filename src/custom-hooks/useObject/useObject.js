import {useState} from "react";

export default function useObject(initialValue) {
    const [object, setObject] = useState(initialValue);

    const updaterFunction = (value) => {
        setObject((prev) => {
            if (typeof value === 'function') {
                const update = value(prev)
                return {
                    ...prev,
                    ...update
                }
            } else {
                return {
                    ...prev,
                    ...value
                }
            }
        })
    }


    return [object, updaterFunction]
}
