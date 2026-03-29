import React, { useState } from "react";
import { enhancePromptAI, generateImageAI } from "../utils/apiHelpers";

function WorkflowText() {
  const [prompt, setPrompt] = useState("");
  const [enhancedPrompt, setEnhancedPrompt] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const enhancePrompt = async () => {
    if (prompt === "") {
      alert("Please enter prompt");
      return;
    }
    const improved = await enhancePromptAI(prompt);
    setEnhancedPrompt(improved);
  };

  const generateImage = async () => {
    if (!enhancedPrompt) {
      alert("Please enhance prompt first");
      return;
    }
    setLoading(true);
    const img = await generateImageAI(enhancedPrompt);
    setImage(img);
    setLoading(false);
  };

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Text to Image Workflow</h2>
      <input
        type="text"
        placeholder="Enter your prompt"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        style={{ padding: "10px", width: "300px" }}
      />
      <br /><br />
      <button onClick={enhancePrompt}>Enhance Prompt</button>
      <br /><br />
      {enhancedPrompt && (
        <div>
          <h3>Enhanced Prompt</h3>
          <textarea value={enhancedPrompt} rows="4" cols="50" readOnly />
          <br /><br />
          <button onClick={generateImage}>Generate Image</button>
          <br /><br />
          {loading && <p>Generating image... please wait</p>}
          {image && (
            <div style={{ marginTop: "20px" }}>
              <h3>Generated Image</h3>
              <img
                src={image}
                alt="generated"
                style={{
                  width: "400px",
                  height: "400px",
                  border: "2px solid #000",
                  borderRadius: "10px",
                }}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default WorkflowText;