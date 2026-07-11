import { Eye } from "lucide-react";

export default function CandidateCard({
  candidate,
  onView,
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 hover:shadow-lg transition">

      <div className="flex justify-between items-start">

        <div>

          <h2 className="text-xl font-semibold text-slate-800">
            {candidate.full_name}
          </h2>

          <p className="text-slate-500 mt-1">
            {candidate.current_role}
          </p>

          <p className="text-sm text-slate-400">
            {candidate.current_company}
          </p>

        </div>

        <div className="text-right">

          <h2 className="text-3xl font-bold text-blue-600">
            {candidate.score}%
          </h2>

          <p className="text-sm text-slate-500">
            TalentDNA Score
          </p>

        </div>

      </div>

      <div className="mt-5">

        <p className="text-sm text-slate-500">

          <strong>Experience:</strong>{" "}
          {candidate.experience_years} Years

        </p>

        <p className="text-sm text-slate-500 mt-2">

          <strong>Location:</strong>{" "}
          {candidate.location}

        </p>

      </div>

      <button
        onClick={() => onView(candidate)}
        className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg flex items-center gap-2"
      >
        <Eye size={16} />
        View Profile
      </button>

    </div>
  );
}