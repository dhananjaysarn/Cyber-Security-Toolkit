import { useState } from "react";

function FileIntegrity() {
  const [hash, setHash] = useState("");

  const handleFile = async (
    file: File
  ) => {
    const buffer = await file.arrayBuffer();

    const hashBuffer =
      await crypto.subtle.digest(
        "SHA-256",
        buffer
      );

    const hashArray = Array.from(
      new Uint8Array(hashBuffer)
    );

    const hash = hashArray
      .map((b) =>
        b.toString(16).padStart(2, "0")
      )
      .join("");

    setHash(hash);
  };

  return (
    <div>
      <h1>File Integrity Checker</h1>

      <input
        type="file"
        onChange={(e) => {
          if (e.target.files?.[0]) {
            handleFile(
              e.target.files[0]
            );
          }
        }}
      />

      <p>{hash}</p>
    </div>
  );
}

export default FileIntegrity;