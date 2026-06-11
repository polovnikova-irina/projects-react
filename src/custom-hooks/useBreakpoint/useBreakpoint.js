import {useEffect, useState} from "react";

export default function createBreakpoint(breakpoints) {

    const getBreakpoint = () => {
        let res;

        for (const key in breakpoints) {
            if(window.innerWidth >= breakpoints[key]) {
                res = key;
            }
        }
        return res;
    }

    function useBreakpoint() {
        const [breakpoint, setBreakpoint] = useState(getBreakpoint());

        useEffect(() => {
            const handleResize = () => {
                setBreakpoint(getBreakpoint());
            }

            window.addEventListener('resize', handleResize);

            return() => {
                window.removeEventListener('resize', handleResize);
            }
        }, []);

        return breakpoint;
    }

    return useBreakpoint;
}