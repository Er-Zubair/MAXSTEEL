import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, Mail, Lock, Loader2 } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

export default function CMSLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError("Email and password are required");
      return;
    }
    setLoading(true);
    setError("");
    const result = await login(email.trim(), password);
    setLoading(false);
    if (result.ok) navigate("/cms");
    else setError(result.error || "Invalid email or password. Please try again.");
  }

  return (
    <div className="min-h-screen bg-[#000101] flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="flex items-center gap-3 justify-center mb-10">
          <div className="w-12 h-12 bg-[#00e3fd] flex items-center justify-center">
            <ShieldCheck className="text-black w-7 h-7" />
          </div>
          <div>
            <p className="font-black tracking-tighter text-2xl text-white leading-none">MAXSTEEL</p>
            <p className="text-[11px] font-mono text-[#00e3fd] uppercase tracking-[0.4em]">CMS Panel</p>
          </div>
        </div>

        <div className="bg-white p-8">
          <h2 className="font-bold uppercase tracking-widest text-sm mb-6">Admin Sign In</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-[10px] font-mono uppercase tracking-widest text-gray-400 block mb-1">
                Email
              </label>
              <div className="relative">
                <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(""); }}
                  placeholder="admin@maxsteel.com"
                  className="w-full pl-9 pr-4 py-3 border border-gray-200 text-sm outline-none focus:border-[#00e3fd] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-mono uppercase tracking-widest text-gray-400 block mb-1">
                Password
              </label>
              <div className="relative">
                <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(""); }}
                  placeholder="Enter your password"
                  className="w-full pl-9 pr-4 py-3 border border-gray-200 text-sm outline-none focus:border-[#00e3fd] transition-colors"
                />
              </div>
              {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#000101] text-white py-3 font-bold text-xs tracking-widest uppercase hover:bg-[#00e3fd] hover:text-black transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? <Loader2 size={16} className="animate-spin" /> : null}
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p className="text-[10px] text-gray-400 mt-6 text-center font-mono">
            Authorized personnel only. All actions are logged.
          </p>
        </div>
      </div>
    </div>
  );
}
