import { Bell, Search } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
export default function Navbar() {

  const { user } = useAuth();

console.log(user);

  return (
    <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between">

      {/* Left */}
      <div>

        <h1 className="text-3xl font-bold text-slate-900">
          Recruiter Platform
        </h1>

        <p className="text-sm text-slate-500 mt-1">
          Welcome back, <span className="font-semibold">{user?.name}</span> 👋
        </p>

      </div>

      {/* Right */}
      <div className="flex items-center gap-6">

        {/* Search */}
        <div className="flex items-center bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 w-80">

          <Search size={18} className="text-slate-400" />

          <input
            type="text"
            placeholder="Search candidates..."
            className="ml-3 w-full bg-transparent outline-none text-slate-700 placeholder:text-slate-400"
          />

        </div>

        {/* Notifications */}
        <button className="relative p-2 rounded-xl hover:bg-slate-100 transition">

          <Bell size={22} className="text-slate-600" />

          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500"></span>

        </button>

        {/* Profile */}
        <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2">

          {/* Avatar */}
          <div className="w-11 h-11 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
            {user?.name?.charAt(0).toUpperCase()}
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-800">
              {user?.name || "Recruiter"}
            </h3>

            <p className="text-xs text-slate-500">
              {user?.email || "Talent Acquisition"}
            </p>
          </div>

        </div>

      </div>

    </header>
  );
}