import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div
      style={{
        width: "250px",
        height: "100vh",
        background: "#020617",
        color: "white",
        padding: "20px",
      }}
    >
      <h2>Tools</h2>

      <ul
        style={{
          listStyle: "none",
          padding: 0,
        }}
      >
        <li>
          <Link to="/" style={{ color: "white" }}>
            Dashboard
          </Link>
        </li>

        <li>
          <Link
            to="/password-checker"
            style={{ color: "white" }}
          >
            Password Checker
          </Link>
        </li>

        <li>
          <Link
            to="/password-generator"
            style={{ color: "white" }}
          >
            Password Generator
          </Link>
        </li>

        <li>
          <Link
            to="/hash-generator"
            style={{ color: "white" }}
          >
            Hash Generator
          </Link>
        </li>

        <li>
          <Link
            to="/base64"
            style={{ color: "white" }}
          >
            Base64 Tool
          </Link>
        </li>

        <li>
          <Link
            to="/url-checker"
            style={{ color: "white" }}
          >
            URL Checker
          </Link>
        </li>

        <li>
          <Link
            to="/file-integrity"
            style={{ color: "white" }}
          >
            File Integrity
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;