import { Link, useNavigate } from "react-router-dom";

export default function NavBar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="px-6 py-3 bg-white shadow flex justify-between items-center">
      <Link to="/" className="text-xl font-bold text-blue-600">Linkly</Link>
      <div className="flex items-center gap-4">
        {user ? (
          <>
            <span className="hidden sm:inline">Hello, <strong>{user.name}</strong></span>
            <button onClick={logout} className="py-1 px-3 rounded border">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="py-1 px-3">Login</Link>
            <Link to="/signup" className="py-1 px-3 rounded bg-blue-600 text-white">Sign up</Link>
          </>
        )}
      </div>
    </nav>
  );
}
