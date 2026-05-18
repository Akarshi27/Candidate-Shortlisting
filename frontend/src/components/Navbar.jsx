import { Link } from "react-router-dom";

function Navbar() {

  return (
    <nav
      style={{
        padding: "20px",
        backgroundColor: "#222",
      }}
    >
      <Link
        to="/"
        style={{
          color: "white",
          marginRight: "20px",
        }}
      >
        Home
      </Link>

      <Link
        to="/candidates"
        style={{
          color: "white",
          marginRight: "20px",
        }}
      >
        Candidates
      </Link>

      <Link
        to="/shortlist"
        style={{
          color: "white",
        }}
      >
        Shortlist
      </Link>
    </nav>
  );
}

export default Navbar;