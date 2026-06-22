import { useState } from "react";

function HashGenerator() {
  const [text, setText] =
    useState("");

  const [hash, setHash] =
    useState("");

  const generateHash =
    async () => {
      const encoder =
        new TextEncoder();

      const data =
        encoder.encode(text);

      const hashBuffer =
        await crypto.subtle.digest(
          "SHA-256",
          data
        );

      const hashArray =
        Array.from(
          new Uint8Array(
            hashBuffer
          )
        );

      const hashHex =
        hashArray
          .map((b) =>
            b
              .toString(16)
              .padStart(2, "0")
          )
          .join("");

      setHash(hashHex);
    };

  return (
    <div
      style={{
        padding: "30px",
      }}
    >
      <h1>
        SHA256 Generator
      </h1>

      <textarea
        rows={5}
        value={text}
        onChange={(e) =>
          setText(
            e.target.value
          )
        }
      />

      <br />

      <button
        onClick={generateHash}
      >
        Generate
      </button>

      <p>{hash}</p>
    </div>
  );
}

export default HashGenerator;