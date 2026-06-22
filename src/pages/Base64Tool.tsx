import { useState } from "react";

function Base64Tool() {
  const [input, setInput] =
    useState("");

  const [output, setOutput] =
    useState("");

  const encodeText = () => {
    setOutput(
      btoa(input)
    );
  };

  const decodeText = () => {
    try {
      setOutput(
        atob(input)
      );
    } catch {
      setOutput(
        "Invalid Base64"
      );
    }
  };

  return (
    <div
      style={{
        padding: "30px",
      }}
    >
      <h1>
        Base64 Encoder /
        Decoder
      </h1>

      <textarea
        rows={5}
        value={input}
        onChange={(e) =>
          setInput(
            e.target.value
          )
        }
      />

      <br />

      <button
        onClick={encodeText}
      >
        Encode
      </button>

      <button
        onClick={decodeText}
      >
        Decode
      </button>

      <h3>Result</h3>

      <textarea
        rows={5}
        value={output}
        readOnly
      />
    </div>
  );
}

export default Base64Tool;