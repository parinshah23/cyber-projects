import { useState } from "react";

function App() {
  const [userInput, setUserInput] = useState("");
  const [safeOutput, setSafeOutput] = useState("");
  const [unsafeOutput, setUnsafeOutput] = useState("");

  const handleInputChange = (e) => {
    const value = e.target.value;
    setUserInput(value);
    setSafeOutput(value); // will display using textContent
    setUnsafeOutput(value); // will display using innerHTML
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>🛡️ XSS Attack Simulator</h1>
      <p>Type something below, even scripts like:</p>
      <code>{`<script>alert('XSS!')</script>`}</code>

      <input
        type="text"
        placeholder="Type anything..."
        value={userInput}
        onChange={handleInputChange}
        style={{
          width: "100%",
          padding: "0.5rem",
          marginTop: "1rem",
          fontSize: "1rem",
        }}
      />

      <div style={{ marginTop: "2rem" }}>
        <h2>🔴 Unsafe Output (Vulnerable)</h2>
        <div
          style={{ border: "1px solid red", padding: "1rem" }}
          dangerouslySetInnerHTML={{ __html: unsafeOutput }}
        ></div>
      </div>

      <div style={{ marginTop: "2rem" }}>
        <h2>🟢 Safe Output (Protected)</h2>
        <div
          style={{ border: "1px solid green", padding: "1rem" }}
        >
          {safeOutput}
        </div>
      </div>
    </div>
  );
}

export default App;
