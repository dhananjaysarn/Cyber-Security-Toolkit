import { useState } from "react";

function PasswordChecker() {
  const [password, setPassword] =
    useState("");

  const calculateStrength = () => {
    let score = 0;

    if (password.length >= 8)
      score++;

    if (/[A-Z]/.test(password))
      score++;

    if (/[a-z]/.test(password))
      score++;

    if (/[0-9]/.test(password))
      score++;

    if (
      /[!@#$%^&*]/.test(password)
    )
      score++;

    return score;
  };

  const score =
    calculateStrength();

  const levels = [
    "Very Weak",
    "Weak",
    "Medium",
    "Strong",
    "Very Strong",
    "Excellent",
  ];

  return (
    <div
      style={{
        padding: "30px",
      }}
    >
      <h1>
        Password Strength Checker
      </h1>

      <input
        type="text"
        value={password}
        onChange={(e) =>
          setPassword(
            e.target.value
          )
        }
        placeholder="Enter Password"
      />

      <h2>
        Strength: {levels[score]}
      </h2>
    </div>
  );
}

export default PasswordChecker;