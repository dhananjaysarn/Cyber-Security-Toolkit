import { Link } from "react-router-dom";

interface ToolCardProps {
  title: string;
  description: string;
  link: string;
}

function ToolCard({
  title,
  description,
  link,
}: ToolCardProps) {
  return (
    <Link
      to={link}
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
          cursor: "pointer",
        }}
      >
        <h3>{title}</h3>

        <p>{description}</p>
      </div>
    </Link>
  );
}

export default ToolCard;