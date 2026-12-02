import { Link } from "react-router";

// Ponovno uporaben gumb. Če prejme "to", se izriše kot povezava (Link).
export default function Button({
  children,
  to,
  variant = "primary",
  size,
  block = false,
  type = "button",
  className = "",
  ...ostalo
}) {
  const razredi = ["btn", `btn--${variant}`, size && `btn--${size}`, block && "btn--block", className]
    .filter(Boolean)
    .join(" ");

  if (to) {
    return (
      <Link to={to} className={razredi} {...ostalo}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={razredi} {...ostalo}>
      {children}
    </button>
  );
}
