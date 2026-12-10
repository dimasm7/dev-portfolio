import { FunctionComponent, useEffect, useState } from "react";

interface ITypewriter {
    words: string[];
    speed?: number;
    pause?: number;
}

const Typewriter: FunctionComponent<ITypewriter> = ({ words, speed = 70, pause = 1600 }) => {
    const [text, setText] = useState("");
    const [index, setIndex] = useState(0);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const word = words[index % words.length];
        let timer: ReturnType<typeof setTimeout> | undefined;
        if (!deleting && text === word) {
            timer = setTimeout(() => setDeleting(true), pause);
        } else if (deleting && text === "") {
            setDeleting(false);
            setIndex((i) => i + 1);
        } else {
            timer = setTimeout(
                () => setText(word.slice(0, text.length + (deleting ? -1 : 1))),
                deleting ? speed / 2 : speed
            );
        }
        return () => clearTimeout(timer);
    }, [text, deleting, index, words, speed, pause]);

    return (
        <span>
            {text}
            <span className="caret" aria-hidden="true" />
        </span>
    );
};

export default Typewriter;
