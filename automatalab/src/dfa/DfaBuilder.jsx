import { useState } from "react";
import { validateDFA } from "./dfaValidator";

export default function DfaBuilder({ onBuild }) {
  const [states, setStates] = useState("q0,q1");
  const [start, setStart] = useState("q0");
  const [accept, setAccept] = useState("q1");
  const [transitions, setTransitions] = useState(
    "q0,a,q1\nq0,b,q0\nq1,a,q1\nq1,b,q0"
  );

  const buildDfa = () => {
    const stateList = states.split(",").map((s) => s.trim());

    const dfa = {
      states: stateList, // ✅ EXPLICIT STATES
      start: start.trim(),
      accept: accept.split(",").map((s) => s.trim()),
      transitions: {}
    };

    transitions.split("\n").forEach((line) => {
      if (!line.trim()) return;

      const parts = line.split(",");
      if (parts.length !== 3) return;

      const [from, symbol, to] = parts.map((s) => s.trim());

      if (!dfa.transitions[from]) dfa.transitions[from] = {};
      dfa.transitions[from][symbol] = to;
    });

    const errors = validateDFA(dfa);
    if (errors.length > 0) {
      alert(errors.join("\n"));
      return;
    }

    onBuild(dfa);
  };

  return (
    <div style={{ marginBottom: "24px" }}>
      <h3>Define DFA</h3>

      <input
        value={states}
        onChange={(e) => setStates(e.target.value)}
        placeholder="States (q0,q1,...)"
      />

      <input
        value={start}
        onChange={(e) => setStart(e.target.value)}
        placeholder="Start state"
        style={{ marginLeft: "8px" }}
      />

      <input
        value={accept}
        onChange={(e) => setAccept(e.target.value)}
        placeholder="Accepting states"
        style={{ marginLeft: "8px" }}
      />

      <textarea
        rows={5}
        style={{ display: "block", marginTop: "8px", width: "300px" }}
        value={transitions}
        onChange={(e) => setTransitions(e.target.value)}
        placeholder="from,symbol,to"
      />

      <button onClick={buildDfa} style={{ marginTop: "8px" }}>
        Build DFA
      </button>
    </div>
  );
}
