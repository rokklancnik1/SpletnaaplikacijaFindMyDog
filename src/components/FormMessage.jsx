// Sporočilo obrazca (napaka, uspeh, informacija) – vsebino prejme prek children
export default function FormMessage({ type = "info", children }) {
  if (!children) return null;
  return (
    <div className={`message message--${type}`} role={type === "error" ? "alert" : "status"}>
      {children}
    </div>
  );
}
