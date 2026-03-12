import { useState, useRef } from "react";

function Exp4() {
  const [controlled, setControlled] = useState("");
  const inputRef = useRef();

  const showUncontrolled = () => {
    alert("Uncontrolled Input: " + inputRef.current.value);
  };

  return (
    <div className="card">
      <h2>Styling and Input Handling</h2>

      <h3>Controlled Input</h3>
      <input
        value={controlled}
        onChange={(e) => setControlled(e.target.value)}
        placeholder="Controlled Input"
      />
      <p>Value: {controlled}</p>

      <h3>Uncontrolled Input</h3>
      <input ref={inputRef} placeholder="Uncontrolled Input" />
      <br /><br />

      <button onClick={showUncontrolled}>Show Value</button>
    </div>
  );
}

export default Exp4;
