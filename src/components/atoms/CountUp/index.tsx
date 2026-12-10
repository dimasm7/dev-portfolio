import { FunctionComponent, useEffect, useRef, useState } from "react";

interface ICountUp {
    to: number;
    suffix?: string;
    duration?: number;
}

// Counts from 0 to `to` the first time it scrolls into view.
const CountUp: FunctionComponent<ICountUp> = ({ to, suffix = "", duration = 1600 }) => {
    const ref = useRef<HTMLSpanElement>(null);
    const [value, setValue] = useState(0);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        let frame = 0;
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            observer.disconnect();
            const start = performance.now();
            const tick = (now: number) => {
                const t = Math.min((now - start) / duration, 1);
                setValue(Math.round((1 - Math.pow(1 - t, 3)) * to));
                if (t < 1) frame = requestAnimationFrame(tick);
            };
            frame = requestAnimationFrame(tick);
        }, { threshold: 0.4 });
        observer.observe(el);
        return () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
        };
    }, [to, duration]);

    return <span ref={ref}>{value}{suffix}</span>;
};

export default CountUp;
