import { useLayoutEffect, useRef, useState } from "react";
import ResumeTemplate from "./ResumeTemplate.jsx";

const PAGE_W = 794;
const PAGE_H = 1123;

export default function TemplateThumb({ template }) {
  const box = useRef(null);
  const [scale, setScale] = useState(0.3);

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / PAGE_W);
    update();
    if (!("ResizeObserver" in window)) return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="thumb-box" ref={box} style={{ aspectRatio: `${PAGE_W} / ${PAGE_H}` }}>
      <div className="thumb-inner" style={{ transform: `scale(${scale})` }} aria-hidden="true">
        <ResumeTemplate template={template} />
      </div>
    </div>
  );
}
