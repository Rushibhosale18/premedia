import React, { useState } from "react";
import WorkflowText from "./components/WorkflowText";
import WorkflowImage from "./components/WorkflowImage";

function App() {
  const [tab, setTab] = useState("text");

  return (
    <div style={{ padding: "20px" }}>
      <h1>Pear Media AI Prototype (Demo)</h1>
      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => setTab("text")} style={{ marginRight: "10px" }}>
          Text Workflow
        </button>
        <button onClick={() => setTab("image")}>Image Workflow</button>
      </div>
      <hr />
      {tab === "text" ? <WorkflowText /> : <WorkflowImage />}
    </div>
  );
}

export default App;