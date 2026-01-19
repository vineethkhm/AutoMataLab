import { Handle, Position } from "reactflow";

export default function CircleNode({ id, data }) {
  const onContextMenu = (e) => {
    e.preventDefault();

    const action = window.prompt(
      "Type:\nstart → set as start\naccept → toggle accept"
    );

    if (action === "start") {
      data.onSetStart(id);
    }

    if (action === "accept") {
      data.onToggleAccept(id);
    }
  };

  return (
    <div
      onContextMenu={onContextMenu}
      style={{
        width: 60,
        height: 60,
        borderRadius: "50%",
        background: data.isStart ? "#2563eb" : "#020617",
        border: data.isAccept
          ? "4px double #22c55e"
          : "2px solid #e5e7eb",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
        fontWeight: "bold",
        cursor: "pointer"
      }}
    >
      {data.label}

      <Handle type="source" position={Position.Right} />
      <Handle type="target" position={Position.Left} />
    </div>
  );
}
