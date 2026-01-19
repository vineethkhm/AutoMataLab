export default function DfaCanvas({ dfa, currentState }) {
  if (!dfa) return null;

  const states = Object.keys(dfa.transitions);

  const radius = 120;
  const centerX = 220;
  const centerY = 220;

  // 🔵 node positions
  const positions = {};
  states.forEach((state, i) => {
    const angle = (2 * Math.PI * i) / states.length;
    positions[state] = {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle)
    };
  });

  // 🔁 flatten transitions
  const transitions = [];
  states.forEach((from) => {
    Object.entries(dfa.transitions[from]).forEach(([symbol, to]) => {
      transitions.push({ from, to, symbol });
    });
  });

  // 🔥 group parallel edges
  const groups = {};
  transitions.forEach((t) => {
    const key = `${t.from}->${t.to}`;
    if (!groups[key]) groups[key] = [];
    groups[key].push(t);
  });

  return (
    <svg width="460" height="460" style={{ background: "#0f172a", borderRadius: "10px" }}>
      {/* ➡️ ARROW DEFINITION */}
      <defs>
        <marker
          id="arrow"
          markerWidth="10"
          markerHeight="10"
          refX="20"
          refY="5"
          orient="auto"
          markerUnits="strokeWidth"
        >
          <path d="M0,0 L10,5 L0,10 z" fill="#94a3b8" />
        </marker>
      </defs>

      {/* 🔁 TRANSITIONS */}
      {Object.entries(groups).map(([key, list]) =>
        list.map((t, index) => {
          const p1 = positions[t.from];
          const p2 = positions[t.to];

          // 🔄 SELF LOOP
          if (t.from === t.to) {
            const loopSize = 30;
            return (
              <g key={`${t.from}-${t.symbol}`}>
                <path
                  d={`
                    M ${p1.x} ${p1.y - 25}
                    C ${p1.x - loopSize} ${p1.y - 60},
                      ${p1.x + loopSize} ${p1.y - 60},
                      ${p1.x} ${p1.y - 25}
                  `}
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="2"
                  markerEnd="url(#arrow)"
                />
                <text
                  x={p1.x}
                  y={p1.y - 65}
                  textAnchor="middle"
                  fill="#e5e7eb"
                  fontSize="12"
                >
                  {t.symbol}
                </text>
              </g>
            );
          }

          // 🔀 PARALLEL EDGES
          const offset =
            list.length === 1 ? 0 : (index - (list.length - 1) / 2) * 35;

          const mx = (p1.x + p2.x) / 2;
          const my = (p1.y + p2.y) / 2 - offset;

          return (
            <g key={`${t.from}-${t.symbol}-${t.to}`}>
              <path
                d={`
                  M ${p1.x} ${p1.y}
                  Q ${mx} ${my}
                    ${p2.x} ${p2.y}
                `}
                fill="none"
                stroke="#94a3b8"
                strokeWidth="2"
                markerEnd="url(#arrow)"
              />
              <text
                x={mx}
                y={my - 6}
                textAnchor="middle"
                fill="#e5e7eb"
                fontSize="12"
              >
                {t.symbol}
              </text>
            </g>
          );
        })
      )}

      {/* 🔵 STATES */}
      {states.map((state) => {
        const { x, y } = positions[state];
        const isAccept = dfa.accept.includes(state);
        const isCurrent = state === currentState;

        return (
          <g key={state}>
            <circle
              cx={x}
              cy={y}
              r="25"
              fill={isCurrent ? "#2563eb" : "#020617"}
              stroke={isAccept ? "#22c55e" : "#e5e7eb"}
              strokeWidth="2"
            />
            <text
              x={x}
              y={y + 4}
              textAnchor="middle"
              fill="white"
              fontSize="14"
            >
              {state}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
