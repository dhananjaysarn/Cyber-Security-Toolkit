import { Link } from "react-router-dom";

function Dashboard() {
  const tools = [
    {
      name: "Password Checker",
      path: "/password-checker",
    },
    {
      name: "Hash Generator",
      path: "/hash-generator",
    },
    {
      name: "Base64 Tool",
      path: "/base64",
    },
    {
      name: "Password Generator",
      path: "/password-generator",
    },
    {
      name: "URL Checker",
      path: "/url-checker",
    },
    {
      name: "File Integrity",
      path: "/file-integrity",
    },
  ];

  return (
    <div
      style={{
        background: "#020617",
        minHeight: "100vh",
        color: "white",
        padding: "30px",
      }}
    >
      <h1>CyberShield Pro</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        {tools.map((tool) => (
          <Link
            key={tool.name}
            to={tool.path}
            style={{
              textDecoration: "none",
            }}
          >
            <div
              style={{
                background: "#0f172a",
                padding: "20px",
                borderRadius: "12px",
                color: "white",
              }}
            >
              <h2>{tool.name}</h2>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;