import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>React Lab</h2>

      <div className="nav-links">
        <Link to="/exp1">Exp1</Link>
        <Link to="/exp2">Exp2</Link>
        <Link to="/exp3">Exp3</Link>
        <Link to="/exp4">Exp4</Link>
        <Link to="/exp5">Exp5</Link>
        <Link to="/exp6">Exp6</Link>
        <Link to="/exp7">Exp7</Link>
        <Link to="/exp8">Exp8</Link>
        <Link to="/exp9">Exp9</Link>
        <Link to="/exp10">Exp10</Link>
      </div>
    </nav>
  );
}

export default Navbar;
