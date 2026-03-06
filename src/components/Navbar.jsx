import { Link } from "react-router-dom";

function Navbar({ cart, user, setUser }) {

  const logout = () => {
    setUser(null);
  };

  return (
    <div className="navbar">

      <Link to="/">Home</Link>

      <Link to="/cart">Cart ({cart.length})</Link>

      {!user ? (
        <>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </>
      ) : (
        <>
          <span>Welcome {user.name}</span>
          <button onClick={logout}>Logout</button>
        </>
      )}

    </div>
  );
}

export default Navbar;