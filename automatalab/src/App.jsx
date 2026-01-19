import { useState } from "react";
import DfaEditor from "./visual/DfaEditor";
import DfaSimulator from "./dfa/DfaSimulator";

export default function App() {
  const [mode, setMode] = useState("visual");
  const [dfaFromVisual, setDfaFromVisual] = useState(null);

  return (
    <div style={{ padding: "20px" }}>
      <h1>AutoMataLab</h1>

      {/* 🔀 MODE SWITCH */}
      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => setMode("visual")}>
          Visual DFA Builder
        </button>{" "}
        <button
          onClick={() => setMode("sim")}
          disabled={!dfaFromVisual}
        >
          DFA Simulator
        </button>
      </div>

      {mode === "visual" && (
        <DfaEditor onExportDfa={setDfaFromVisual} />
      )}

      {mode === "sim" && (
        <DfaSimulator initialDfa={dfaFromVisual} />
      )}
    </div>
  );
}
