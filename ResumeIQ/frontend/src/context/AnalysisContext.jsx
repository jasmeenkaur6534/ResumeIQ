import { createContext, useContext, useState, useCallback } from "react";
import { analyzeResume } from "../api";

const AnalysisContext = createContext(null);

export function AnalysisProvider({ children }) {
  const [file, setFile] = useState(null);
  const [jd, setJd] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const chooseFile = useCallback((f) => {
    setFile(f);
    setResult(null);
    setError("");
  }, []);

  const run = useCallback(async () => {
    setLoading(true);
    setError("");
    setResult(null);
    try {
      setResult(await analyzeResume(file, jd));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [file, jd]);

  const clearResult = useCallback(() => {
    setResult(null);
    setError("");
  }, []);

  return (
    <AnalysisContext.Provider
      value={{ file, chooseFile, jd, setJd, result, loading, error, run, clearResult }}
    >
      {children}
    </AnalysisContext.Provider>
  );
}

export const useAnalysis = () => useContext(AnalysisContext);
