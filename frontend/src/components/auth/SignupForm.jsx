import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import authApi from "../../services/authApi";

export default function SignupForm() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

  const handleSignup = async (e) => {

    e.preventDefault();

    try {

      await authApi.post("/signup", form);

      alert("Account Created Successfully");

      navigate("/login");

    } catch (err) {

      alert(err.response?.data?.detail || "Signup Failed");

    }

  };

  return (

    <div className="bg-white w-[430px] rounded-2xl shadow-xl p-8">

      <h1 className="text-3xl font-bold text-center">
        TalentDNA AI
      </h1>

      <p className="text-center text-slate-500 mt-2 mb-8">
        Create Recruiter Account
      </p>

      <form
        onSubmit={handleSignup}
        className="space-y-5"
      >

        <input
          name="name"
          placeholder="Full Name"
          className="w-full border rounded-lg p-3"
          onChange={handleChange}
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          className="w-full border rounded-lg p-3"
          onChange={handleChange}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          className="w-full border rounded-lg p-3"
          onChange={handleChange}
        />

        <button
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"
        >
          Create Account
        </button>

      </form>

      <p className="text-center mt-6">

        Already have an account?

        <Link
          to="/login"
          className="text-blue-600 ml-2"
        >
          Login
        </Link>

      </p>

    </div>

  );

}