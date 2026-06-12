import createBreakpoint from "./useBreakpoint.js";

const useBreakpoint = createBreakpoint({
    mobile: 0,
    tablet: 768,
    desktop: 1024,
});

export default function Component7() {
    const breakpoint = useBreakpoint();

    return (
        <div>
            {breakpoint === 'mobile' && <p>Mobile</p>}
            {breakpoint === 'tablet' && <p>Tablet</p>}
            {breakpoint === 'desktop' && <p>Desktop</p>}
        </div>
    );
}