import {
  LayoutDashboard,
  Briefcase,
  Users,
  BarChart3,
  BrainCircuit,
  Settings,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";



const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { name: "Jobs", icon: Briefcase, path: "/jobs" },
  { name: "Candidates", icon: Users, path: "/candidates" },
  { name: "Analytics", icon: BarChart3, path: "/analytics" },
  { name: "AI Insights", icon: BrainCircuit, path: "/insights" },
  { name: "Settings", icon: Settings, path: "/settings" },
];

export default function Sidebar() {
  const navigate = useNavigate();

const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");

};
  return (
    <aside className="w-72 bg-white border-r border-slate-200 flex flex-col">

      {/* Logo */}
      <div className="p-6 border-b border-slate-200">

        <div className="flex items-center gap-3">

          <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white text-xl font-bold shadow-md">
            T
          </div>

          <div>
            <h1 className="text-xl font-bold text-slate-900">
              TalentDNA
            </h1>

            <p className="text-sm text-slate-500">
              AI-Based Hiring Platform
            </p>
          </div>

        </div>

      </div>

      {/* Navigation */}

      <nav className="flex-1 px-4 py-6 space-y-2">

        {menuItems.map((item) => {

          const Icon = item.icon;

          return (

            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-blue-50 text-blue-700 border border-blue-100"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`
              }
            >

              <Icon size={20} />

              <span>{item.name}</span>

            </NavLink>

          );

        })}

      </nav>

      {/* Footer */}

      <div className="p-5 border-t border-slate-200">

        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">

          <p className="font-semibold text-slate-800">
            TalentDNA AI
          </p>

          <p className="text-sm text-slate-500 mt-1">
            Enterprise Edition
          </p>

          <div className="flex items-center gap-2 mt-4">

            <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>

            <span className="text-sm text-slate-600">
              AI Engine Online
            </span>

          </div>

        </div>
         <button
    onClick={handleLogout}
    className="bg-red-500 text-white px-4 py-2 rounded-lg"
>
    Logout
</button>

      </div>
     

    </aside>
  );
}