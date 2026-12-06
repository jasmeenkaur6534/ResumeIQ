import { useLayoutEffect, useRef, useState } from "react";

const PAGE_W = 794;

export default function ScaledPage({ children }) {
  const wrap = useRef(null);
  const inner = useRef(null);
  const [scale, setScale] = useState(0.6);
  const [height, setHeight] = useState(700);

  useLayoutEffect(() => {
    const w = wrap.current;
    const i = inner.current;
    if (!w || !i) return;
    const update = () => {
      const s = Math.min(1, w.clientWidth / PAGE_W);
      setScale(s);
      setHeight(i.offsetHeight * s);
    };
    update();
    if (!("ResizeObserver" in window)) return;
    const ro = new ResizeObserver(update);
    ro.observe(w);
    ro.observe(i);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="scaled-wrap" ref={wrap} style={{ height }}>
      <div className="scaled-inner" ref={inner} style={{ width: PAGE_W, transform: `scale(${scale})` }}>
        {children}
      </div>
    </div>
  );
}
