import { FunctionComponent, ReactNode, useEffect, useRef, useState } from "react";

interface IReveal {
    children: ReactNode;
    delay?: number;
    from?: "up" | "left" | "right";
    className?: string;
}

// Fades + slides its children in once they scroll into view.
const Reveal: FunctionComponent<IReveal> = ({ children, delay = 0, from = "up", className = "" }) => {
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setVisible(true);
                observer.disconnect();
            }
        }, { threshold: 0.12 });
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            className={["reveal", from !== "up" ? `from-${from}` : "", visible ? "is-visible" : "", className].join(" ")}
            style={{ "--d": `${delay}ms` } as React.CSSProperties}
        >
            {children}
        </div>
    );
};

export default Reveal;
