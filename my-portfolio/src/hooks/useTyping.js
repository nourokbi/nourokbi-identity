import { useEffect, useRef, useState } from "react";

export default function useTyping(titles) {
  const [text, setText] = useState("");
  const state = useRef({ ti: 0, ci: 0, del: false });

  useEffect(() => {
    let timeout;

    function tick() {
      const { ti, ci, del } = state.current;
      const t = titles[ti];

      if (!del) {
        const next = ci + 1;
        setText(t.slice(0, next));

        if (next === t.length) {
          state.current = { ti, ci: next, del: true };
          timeout = setTimeout(tick, 1800);
        } else {
          state.current = { ti, ci: next, del: false };
          timeout = setTimeout(tick, 85);
        }
      } else {
        const next = ci - 1;
        setText(t.slice(0, next));

        if (next === 0) {
          state.current = { ti: (ti + 1) % titles.length, ci: 0, del: false };
          timeout = setTimeout(tick, 400);
        } else {
          state.current = { ti, ci: next, del: true };
          timeout = setTimeout(tick, 45);
        }
      }
    }

    timeout = setTimeout(tick, 1500);
    return () => clearTimeout(timeout);
  }, [titles]);

  return text;
}
