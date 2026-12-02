import { Link } from "react-router";
import logo from "../assets/logo.svg";

export default function Logo({ onClick }) {
  return (
    <Link to="/" className="logo" onClick={onClick} aria-label="FindMyDog – domača stran">
      <img src={logo} alt="" width="36" height="36" />
      <span>
        Find<b>My</b>Dog
      </span>
    </Link>
  );
}
