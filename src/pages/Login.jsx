import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/quiz");
    } catch (err) {
      setError("Invalid Email or Password");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#030712] p-6 relative overflow-hidden">
      {/* Heavy Mesh Gradients for Premium Studio Feel */}
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[180px] pointer-events-none"></div>

      <div className="w-full max-w-lg rounded-[32px] bg-[#0b0f19]/80 px-8 py-12 md:p-12 shadow-[0_0_100px_rgba(6,182,212,0.1)] border border-slate-800/90 backdrop-blur-3xl relative z-10">
        
        {/* Welcome branding */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center h-20 w-20 rounded-3xl bg-gradient-to-tr from-cyan-400 to-blue-600 text-4xl mb-6 shadow-[0_0_35px_rgba(6,182,212,0.4)] ring-4 ring-cyan-400/20">
            ⚡
          </div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight uppercase bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
            Sign In
          </h2>
          <p className="text-slate-400 font-medium text-base mt-3">Welcome to MindSpark Elite Challenge</p>
        </div>

        {error && (
          <div className="bg-rose-500/10 border-2 border-rose-500/30 text-rose-400 text-sm p-4 rounded-2xl text-center mb-8 font-semibold">
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-3">Email Address</label>
            <input
              type="email"
              placeholder="name@domain.com"
              className="w-full p-5 rounded-2xl bg-[#030712]/90 border-2 border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/10 transition-all duration-300 font-medium text-lg"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-3">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full p-5 rounded-2xl bg-[#030712]/90 border-2 border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/10 transition-all duration-300 font-medium text-lg"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* MASSIVE PREMIUM BUTTON */}
          <button className="w-full relative group overflow-hidden bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-black text-xl py-5 rounded-2xl shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 tracking-wider uppercase">
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></span>
            Get Started 🚀
          </button>
        </form>

        <p className="text-slate-400 text-base text-center mt-8 font-medium">
          New to MindSpark?{" "}
          <Link to="/signup" className="text-cyan-400 font-bold hover:text-cyan-300 hover:underline transition-all">
            Create account
          </Link>
        </p>
      </div>
    </div>
  );
}