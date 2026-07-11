import { useState } from "react";
import {
  X,
  CheckCircle,
  AlertCircle,
  Circle,
} from "lucide-react";

export default function DecisionWorkspace({
  candidate,
  onClose,
}) {
  const [notes, setNotes] = useState("");

  const recommendation =
    candidate.score >= 90
      ? {
          text: "Strong Hire",
          color: "bg-green-100 text-green-700",
        }
      : candidate.score >= 75
      ? {
          text: "Consider",
          color: "bg-yellow-100 text-yellow-700",
        }
      : {
          text: "Reject",
          color: "bg-red-100 text-red-700",
        };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-end z-50">

      <div className="w-[430px] bg-white h-screen shadow-2xl overflow-y-auto">

        <div className="flex justify-between items-center p-6 border-b">

          <h2 className="text-2xl font-bold">
            Decision Workspace
          </h2>

          <button onClick={onClose}>
            <X />
          </button>

        </div>

        <div className="p-6">

          <div className="flex items-center gap-4">

            <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold">
              {candidate.name?.charAt(0)}
            </div>

            <div>

              <h2 className="text-xl font-bold">
                {candidate.name}
              </h2>

              <p className="text-slate-500">
                AI Candidate Profile
              </p>

            </div>

          </div>

          <div className="mt-6">

            <h3 className="font-semibold mb-2">
              Overall Match
            </h3>

            <div className="w-full bg-slate-200 rounded-full h-3">

              <div
                className="bg-blue-600 h-3 rounded-full"
                style={{
                  width: `${candidate.score}%`,
                }}
              />

            </div>

            <p className="mt-2 font-semibold">
              {candidate.score}%
            </p>

          </div>

          <div className="mt-6">

            <h3 className="font-semibold mb-2">
              Recommendation
            </h3>

            <span
              className={`px-4 py-2 rounded-full font-semibold ${recommendation.color}`}
            >
              {recommendation.text}
            </span>

          </div>

          <div className="mt-8">

            <h3 className="font-semibold mb-4">
              Recruiter Checklist
            </h3>

            <div className="space-y-3">

              <div className="flex items-center gap-2">
                <CheckCircle
                  className="text-green-600"
                  size={18}
                />
                Technical Skills
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle
                  className="text-green-600"
                  size={18}
                />
                Resume Reviewed
              </div>

              <div className="flex items-center gap-2">
                <AlertCircle
                  className="text-yellow-500"
                  size={18}
                />
                Interview Required
              </div>

              <div className="flex items-center gap-2">
                <Circle
                  className="text-slate-400"
                  size={18}
                />
                HR Discussion Pending
              </div>

            </div>

          </div>

          <div className="mt-8">

            <h3 className="font-semibold mb-3">
              Recruiter Notes
            </h3>

            <textarea
              rows="6"
              value={notes}
              onChange={(e) =>
                setNotes(e.target.value)
              }
              placeholder="Write observations..."
              className="w-full border rounded-lg p-3"
            />

          </div>

          <button
            className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"
          >
            Save Decision
          </button>

        </div>

      </div>

    </div>
  );
}