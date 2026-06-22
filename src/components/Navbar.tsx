import { Shield } from "lucide-react";

function Navbar() {
  return (
    <nav
      style={{
        background: "#0f172a",
        padding: "15px 25px",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <Shield size={28} />
        <h2>CyberShield Pro</h2>
      </div>

      <p>Cyber Security Toolkit</p>
    </nav>
  );
}

export default Navbar;