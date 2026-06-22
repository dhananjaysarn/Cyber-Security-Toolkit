import { useState } from "react";

function UrlChecker() {
  const [url, setUrl] = useState("");

  const suspiciousWords = [
    "login",
    "verify",
    "banking",
    "secure-update",
    "free-money",
  ];

  const isSafe = !suspiciousWords.some((word) =>
    url.toLowerCase().includes(word)
  );

  return (
    <div>
      <h1>URL Safety Checker</h1>

      <input
        type="text"
        placeholder="Enter URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      {url && (
        <p>
          {isSafe
            ? "✅ Safe URL"
            : "❌ Suspicious URL"}
        </p>
      )}
    </div>
  );
}

export default UrlChecker;