import { useState } from "react";
import "./App.css";

function App() {
  const [image, setImage] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  return (
    <div className="container">
      <h2>Upload Profile Picture</h2>

      {/* Preview */}
      <img
        id="preview"
        src={image || ""}
        alt="Preview"
        className="preview-img"
      />

      {/* File input */}
      <input type="file" accept="image/*" onChange={handleImageUpload} />
    </div>
  );
}

export default App;
