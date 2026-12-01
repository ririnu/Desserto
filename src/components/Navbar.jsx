import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        🧁 DESERTO
      </div>

      <div className="nav-links">

        <NavLink to="/dashboard">
          Dashboard
        </NavLink>

        <NavLink to="/add-product">
          Add Product
        </NavLink>

        <NavLink to="/manage-products">
          Manage Products
        </NavLink>

      </div>

      <button className="logout-btn">
        Logout
      </button>

    </nav>
  );
}

export default Navbar;