import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../auth/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="fixed top-0 w-full z-50 glass border-b border-gray-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to={user ? "/dashboard" : "/"} className="flex-shrink-0 flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <span className="text-white font-bold text-xl leading-none">A</span>
              </div>
              <span className="font-extrabold text-2xl tracking-tight text-gradient">
                ATS Pro
              </span>
            </Link>
            
            <div className="ml-10 flex items-baseline space-x-2">
              <Link to="/apply" className="text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200">
                Careers (Apply)
              </Link>
              {user && (
                <>
                  <Link to="/dashboard" className="text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200">
                    Dashboard
                  </Link>
                  <Link to="/jobs" className="text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200">
                    Jobs Management
                  </Link>
                </>
              )}
            </div>
          </div>
          <div className="flex items-center">
            {user ? (
              <div className="flex items-center space-x-5">
                <div className="flex flex-col items-end">
                  <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Welcome</span>
                  <span className="text-slate-800 text-sm font-bold">{user}</span>
                </div>
                <button
                   onClick={handleLogout}
                   className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                 to="/"
                 className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 py-2.5 rounded-xl text-sm font-bold transition-all shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:-translate-y-0.5"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
