import React, { useState } from "react";

function WorkflowImage() {
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setPreview(reader.result); // base64 string
    };
    reader.readAsDataURL(file);
  };

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Image Workflow</h2>
      <input type="file" accept="image/*" onChange={handleFileChange} />
      <br /><br />
      {preview && (
        <div>
          <h3>Uploaded Image Preview</h3>
          <img
            src={preview}
            alt="uploaded"
            style={{
              width: "400px",
              height: "400px",
              objectFit: "contain",
              border: "2px solid #000",
              borderRadius: "10px",
            }}
          />
        </div>
      )}
    </div>
  );
}

export default WorkflowImage