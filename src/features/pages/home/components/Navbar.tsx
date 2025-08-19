import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <header>
      <nav className="navbar py-10 bg-gradient-to-b from-blue-200 to-pink-500 mask-b-from-10">
        <Link to="/" className="primary-btn">
          Home
        </Link>
      </nav>
    </header>
  );
};

export default Navbar;
