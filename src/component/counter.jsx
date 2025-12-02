import { useState, useEffect } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  // Determine text color based on count
  const textColor = count > 0 ? "green" : count < 0 ? "red" : "black";

  const countStyle = {
    fontSize: "2rem",
    fontWeight: "bold",
    color: textColor,
  };

  const buttonStyle = {
    margin: "0 5px",
    padding: "5px 10px",
    fontSize: "1rem",
  };

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "ArrowUp") {
        setCount((prev) => prev + 1);
      } else if (event.key === "ArrowDown") {
        setCount((prev) => (prev > 0 ? prev - 1 : 0)); // prevent going below 0
      } else if (event.key.toLowerCase() === "r") {
        setCount(0);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    // Clean up listener on unmount
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Counter App</h1>
      <p style={countStyle}>{count}</p>

      <button style={buttonStyle} onClick={() => setCount(count + 1)}>+</button>
      <button
        style={buttonStyle}
        onClick={() => setCount(count > 0 ? count - 1 : 0)}
        disabled={count === 0}
      >
        -
      </button>
      <button style={buttonStyle} onClick={() => setCount(0)}>
        Reset
      </button>

      <p style={{ marginTop: "20px", fontStyle: "italic" }}>
        Use Arrow Up/Down keys to increment/decrement, "R" to reset
      </p>
    </div>
  );
};

export default Counter;
