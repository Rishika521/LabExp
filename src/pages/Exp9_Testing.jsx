import { useState } from "react";

function ProductCard({ name }) {
  return (
    <div className="card">
      <h3>{name}</h3>
    </div>
  );
}

function Exp9() {
  const [count, setCount] = useState(0);

  return (
    <div className="card">
      <h2>Testing Components Demo</h2>

      <ProductCard name="Laptop" />
      <ProductCard name="Phone" />

      <p>Count: {count}</p>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}

export default Exp9;
