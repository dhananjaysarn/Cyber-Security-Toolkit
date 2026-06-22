import { useState } from "react";

function PasswordGenerator() {
  const [password, setPassword] = useState("");

  const generatePassword = () => {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

    let password = "";

    for (let i = 0; i < 16; i++) {
      password += chars.charAt(
        Math.floor(Math.random() * chars.length)
      );
    }

    setPassword(password);
  };

  return (
    <div>
      <h1>Password Generator</h1>

      <button onClick={generatePassword}>
        Generate Password
      </button>

      <p>{password}</p>
    </div>
  );
}

export default PasswordGenerator;
