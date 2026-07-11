import { X } from "lucide-react";

export default function CandidateModal({ candidate, onClose }) {
  if (!candidate) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white rounded-xl shadow-xl w-[650px] max-h-[90vh] overflow-y-auto">

        <div className="flex justify-between items-center border-b p-5">

          <h2 className="text-2xl font-semibold">
            Candidate Profile
          </h2>

          <button onClick={onClose}>
            <X />
          </button>

        </div>

        <div className="p-6 space-y-4">

          <div>
            <h3 className="font-semibold text-slate-500">Name</h3>
            <p>{candidate.name}</p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-500">Email</h3>
            <p>{candidate.email}</p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-500">Phone</h3>
            <p>{candidate.phone}</p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-500">Location</h3>
            <p>{candidate.location}</p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-500">Experience</h3>
            <p>{candidate.experience_years} Years</p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-500">Education</h3>
            <p>{candidate.education}</p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-500">Current Role</h3>
            <p>{candidate.current_role}</p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-500">Company</h3>
            <p>{candidate.current_company}</p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-500">Skills</h3>
            <p>{candidate.skills}</p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-500">Projects</h3>
            <p>{candidate.projects}</p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-500">
              TalentDNA Score
            </h3>

            <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full">
              {candidate.score}%
            </span>

          </div>

        </div>

      </div>

    </div>
  );
}