import { FunctionComponent, MouseEvent, ReactNode, useRef } from "react";

interface ITiltCard {
    children: ReactNode;
    className?: string;
}

// 3D tilt that follows the cursor, plus a moving spotlight (--mx / --my).
const TiltCard: FunctionComponent<ITiltCard> = ({ children, className = "" }) => {
    const ref = useRef<HTMLDivElement>(null);

    const handleMove = (e: MouseEvent<HTMLDivElement>) => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 8}deg) rotateY(${(x - 0.5) * 8}deg) translateY(-4px)`;
        el.style.setProperty("--mx", `${x * 100}%`);
        el.style.setProperty("--my", `${y * 100}%`);
    };

    const reset = () => {
        if (ref.current) ref.current.style.transform = "";
    };

    return (
        <div ref={ref} onMouseMove={handleMove} onMouseLeave={reset} className={["tilt-card", className].join(" ")}>
            {children}
        </div>
    );
};

export default TiltCard;
