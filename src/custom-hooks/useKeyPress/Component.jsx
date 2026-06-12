import useKeyPress from "./useKeyPress.js";

export default function Component11() {
    useKeyPress('a', (e) => {
        e.preventDefault();
        console.log('The "a" key was pressed');
    });

    return null;
}