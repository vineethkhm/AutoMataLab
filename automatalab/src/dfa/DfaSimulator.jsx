import { useState, useEffect } from "react";
import { simulateDFA } from "./dfaEngine";
import DfaCanvas from "./DfaCanvas";

export default function DfaSimulator({ initialDfa }) {
  const [dfa, setDfa] = useState(initialDfa);
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setDfa(initialDfa);
    setResult(null);
    setStepIndex(0);
    setFinished(false);
  }, [initialDfa]);

  const run = () => {
    if (!dfa) return;
    const res = simulateDFA(dfa, input);
    setResult(res);
    setStepIndex(0);
    setFinished(false);
  };

  const next = () => {
    if (!result) return;

    setStepIndex((i) => {
      const next = i + 1;
      if (next >= result.steps.length) {
        setFinished(true);
        return result.steps.length;
      }
      return next;
    });
  };

  const currentState =
    !dfa
      ? null
      : stepIndex === 0
      ? dfa.start
      : result?.steps[Math.min(stepIndex - 1, result.steps.length - 1)]?.to;

  return (
    <div style={{ marginTop: 24 }}>
      <h2>DFA Simulator</h2>

      <DfaCanvas dfa={dfa} currentState={currentState} />

      <input
        placeholder="Enter input string"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{ marginTop: 12 }}
      />

      <div style={{ marginTop: 12 }}>
        <button onClick={run}>Run</button>{" "}
        <button onClick={next} disabled={finished || !result}>
          Next
        </button>{" "}
        <button onClick={() => setResult(null)}>Reset</button>
      </div>

      {finished && result && (
        <h3 style={{ marginTop: 16 }}>
          {result.accepted ? "✅ Accepted" : "❌ Rejected"}
        </h3>
      )}
    </div>
  );
}
