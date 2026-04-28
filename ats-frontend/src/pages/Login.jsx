import { useState, useContext } from "react";
import { AuthContext } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await login(username, password);
      navigate("/dashboard");
    } catch (err) {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="flex items-center justify-center p-4 h-[calc(100vh-8rem)]">
      <div className="w-full max-w-md space-y-8 glass-card p-10 rounded-3xl relative z-10 overflow-hidden">
        {/* Decorative corner blur */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>

        <div className="relative text-center">
          <h2 className="mt-2 text-4xl font-extrabold text-slate-800 tracking-tight">
            Welcome back
          </h2>
          <p className="mt-3 text-sm text-slate-500 font-medium">
            Sign in to access your recruitment portal
          </p>
        </div>

        <form className="mt-8 space-y-6 relative" onSubmit={handleLogin}>
          {error && (
            <div className="bg-red-500/10 border border-red-500/50 backdrop-blur-md rounded-xl p-4 animate-pulse">
              <p className="text-sm text-red-600 font-semibold text-center">{error}</p>
            </div>
          )}
          
          <div className="space-y-4">
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
              <input
                name="username"
                type="text"
                required
                className="relative block w-full px-5 py-4 border-none bg-white/60 focus:bg-white backdrop-blur-sm text-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-slate-400 font-medium shadow-sm transition-all duration-300"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
              <input
                name="password"
                type="password"
                required
                className="relative block w-full px-5 py-4 border-none bg-white/60 focus:bg-white backdrop-blur-sm text-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-slate-400 font-medium shadow-sm transition-all duration-300"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="relative w-full flex justify-center py-4 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 shadow-lg shadow-indigo-500/40 hover:shadow-indigo-500/60 transform hover:-translate-y-1 transition-all duration-300"
            >
              Sign in to ATS Pro
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}