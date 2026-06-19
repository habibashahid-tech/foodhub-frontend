import { Link, useLocation, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const menuItem = (path, label) => {
    const active = location.pathname === path;

    return (
      <Link
        to={path}
        className={`px-4 py-2 rounded-lg transition ${
          active
            ? "bg-orange-500 text-white"
            : "text-white/70 hover:bg-white/10 hover:text-white"
        }`}
      >
        {label}
      </Link>
    );
  };

  return (
    <div className="w-64 min-h-screen bg-zinc-900 border-r border-white/10 flex flex-col p-5">

      {/* LOGO */}
      <h1 className="text-2xl font-bold text-orange-500 mb-8">
        FoodHub Admin
      </h1>

      {/* MENU */}
      <div className="flex flex-col gap-2 flex-1">

        {menuItem("/dashboard", "Dashboard")}
        {menuItem("/analytics", "Analytics")}
        {menuItem("/orders", "Orders")}
        {menuItem("/menu-manager", "Menu Manager")}

      </div>

      {/* LOGOUT */}
      <button
        onClick={logout}
        className="mt-6 bg-red-500 hover:bg-red-600 py-2 rounded-lg font-semibold transition"
      >
        Logout
      </button>

    </div>
  );
};

export default Sidebar;