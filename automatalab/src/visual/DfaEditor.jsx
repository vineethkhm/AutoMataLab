import ReactFlow, {
  addEdge,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState
} from "reactflow";
import "reactflow/dist/style.css";
import CircleNode from "./CircleNode";
import { useRef } from "react";

const nodeTypes = { circle: CircleNode };
let stateCounter = 1;

export default function DfaEditor({ onExportDfa }) {
  const [nodes, setNodes, onNodesChange] = useNodesState([
    {
      id: "q0",
      type: "circle",
      position: { x: 300, y: 200 },
      data: {
        label: "q0",
        isStart: true,
        isAccept: false
      }
    }
  ]);

  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const lastClick = useRef(0);

  // 🔁 set start state
  const setStart = (id) => {
    setNodes((nds) =>
      nds.map((n) => ({
        ...n,
        data: { ...n.data, isStart: n.id === id }
      }))
    );
  };

  // ✅ toggle accept state
  const toggleAccept = (id) => {
    setNodes((nds) =>
      nds.map((n) =>
        n.id === id
          ? { ...n, data: { ...n.data, isAccept: !n.data.isAccept } }
          : n
      )
    );
  };

  // 🖱️ double-click add node
  const onPaneClick = (event) => {
    const now = Date.now();
    if (now - lastClick.current > 250) {
      lastClick.current = now;
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const id = `q${stateCounter++}`;

    setNodes((nds) => [
      ...nds,
      {
        id,
        type: "circle",
        position: {
          x: event.clientX - bounds.left,
          y: event.clientY - bounds.top
        },
        data: {
          label: id,
          isStart: false,
          isAccept: false
        }
      }
    ]);
  };

  // 🔗 connect states
  const onConnect = (params) => {
    const symbol = prompt("Enter transition symbol:", "a");
    if (!symbol) return;

    setEdges((eds) =>
      addEdge(
        {
          ...params,
          label: symbol,
          markerEnd: { type: "arrowclosed" }
        },
        eds
      )
    );
  };

  // 📤 export DFA
  const exportDfa = () => {
    const startNode = nodes.find((n) => n.data.isStart);

    const dfa = {
      start: startNode?.id,
      accept: nodes.filter((n) => n.data.isAccept).map((n) => n.id),
      transitions: {}
    };

    nodes.forEach((n) => (dfa.transitions[n.id] = {}));
    edges.forEach((e) => {
      dfa.transitions[e.source][e.label] = e.target;
    });

    onExportDfa(dfa);
    alert("DFA sent to simulator ✔");
  };

  // 🧠 inject handlers into nodes
  const nodesWithHandlers = nodes.map((n) => ({
    ...n,
    data: {
      ...n.data,
      onSetStart: setStart,
      onToggleAccept: toggleAccept
    }
  }));

  return (
    <>
      <div style={{ height: "520px", border: "1px solid #333" }}>
        <ReactFlow
          nodes={nodesWithHandlers}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onPaneClick={onPaneClick}
          panOnScroll
          fitView
        >
          <Background />
          <Controls />
          <MiniMap />
        </ReactFlow>
      </div>

      <button onClick={exportDfa} style={{ marginTop: 12 }}>
        ▶ Send to DFA Simulator
      </button>
    </>
  );
}