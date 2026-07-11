import { useState } from "react";

import { useAuth } from "../../context/AuthContext";

export default function ProfileSettings() {

  const { user, login } = useAuth();

const [profile, setProfile] = useState({
  name: user?.name || "",
  email: user?.email || "",
  company: "TalentDNA AI",
  designation: "HR Manager",
});

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">

      <h2 className="text-2xl font-semibold text-slate-800 mb-6">
        Recruiter Profile
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        <div>
          <label className="text-sm text-slate-600">Full Name</label>

          <input
            type="text"
            name="name"
            value={profile.name}
            onChange={handleChange}
            className="mt-2 w-full border rounded-lg px-4 py-2"
          />
        </div>

        <div>
          <label className="text-sm text-slate-600">Email</label>

          <input
            type="email"
            name="email"
            value={profile.email}
            onChange={handleChange}
            className="mt-2 w-full border rounded-lg px-4 py-2"
          />
        </div>

        <div>
          <label className="text-sm text-slate-600">Company</label>

          <input
            type="text"
            name="company"
            value={profile.company}
            onChange={handleChange}
            className="mt-2 w-full border rounded-lg px-4 py-2"
          />
        </div>

        <div>
          <label className="text-sm text-slate-600">Designation</label>

          <input
            type="text"
            name="designation"
            value={profile.designation}
            onChange={handleChange}
            className="mt-2 w-full border rounded-lg px-4 py-2"
          />
        </div>

      </div>

      <button
  onClick={() => {
    login(profile, localStorage.getItem("token"));
    alert("Profile Updated Successfully");
  }}
  className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
>
  Save Changes
</button>

    </div>
  );
}