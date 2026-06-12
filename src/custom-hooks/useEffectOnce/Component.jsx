import useEffectOnce from "./useEffectOnce.js";

export default function Component3() {
    useEffectOnce(() => {
        console.log('Running effect once on mount');

        return () => {
            console.log('Running clean-up of effect on unmount');
        };
    });

    return null;
}