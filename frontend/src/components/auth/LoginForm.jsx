import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import authApi from "../../services/authApi";
import { useAuth } from "../../context/AuthContext";

export default function LoginForm() {

  const navigate = useNavigate();

  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const res = await authApi.post("/login", {
        email,
        password,
      });
      console.log(res.data);

      
      login(res.data.user, res.data.token);

       console.log(localStorage.getItem("user"));

      navigate("/dashboard");

    } catch (err) {

      alert(err.response?.data?.detail || "Login Failed");

    }

  };

  return (

    <div className="bg-white w-[420px] rounded-2xl shadow-xl p-8">

      <h1 className="text-3xl font-bold text-center mb-2">
        TalentDNA AI
      </h1>

      <p className="text-center text-slate-500 mb-8">
        Recruiter Login
      </p>

      <form
        onSubmit={handleLogin}
        className="space-y-5"
      >

        <input
          type="email"
          placeholder="Email"
          className="w-full border rounded-lg p-3"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border rounded-lg p-3"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"
        >
          Login
        </button>

      </form>

      <p className="text-center mt-6">

        Don't have an account?

        <Link
          to="/signup"
          className="text-blue-600 ml-2"
        >
          Signup
        </Link>

      </p>

    </div>

  );

}