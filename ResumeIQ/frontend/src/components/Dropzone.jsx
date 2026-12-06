import { useRef, useState } from "react";
import { validatePdf } from "../utils";

export default function Dropzone({ file, onFile, large = false }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");

  function pick(f) {
    if (!f) return;
    const problem = validatePdf(f);
    setError(problem);
    if (!problem) onFile(f);
  }

  return (
    <>
      <div
        className={`dropzone ${large ? "large" : ""} ${dragging ? "dragging" : ""} ${file ? "has-file" : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          pick(e.dataTransfer.files?.[0]);
        }}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          hidden
          onChange={(e) => {
            pick(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
        <svg className="drop-icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
          <path d="M14 3v5h5" />
          <path d="M12 17v-5m0 0-2 2m2-2 2 2" />
        </svg>
        {file ? (
          <>
            <strong className="file-name">{file.name}</strong>
            <span>{(file.size / 1024).toFixed(0)} KB. Click to replace.</span>
          </>
        ) : (
          <>
            <strong>Drop your resume here</strong>
            <span>PDF only, up to 5 MB. Or click to browse.</span>
          </>
        )}
      </div>
      {error && <p className="field-error" role="alert">{error}</p>}
    </>
  );
}
