import { Link } from "react-router-dom";

export default function NavLinkItem({ url, title }) {
  return (
    <li className="highlight inline-block text-white">
      <Link to={`/${url}`} className="block px-3 py-2">
        {title}
      </Link>
    </li>
  );
}
