import { useState } from "react";
import { useJob } from "../../context/JobContext";
import { Eye, Star, Search } from "lucide-react";
import DecisionWorkspace from "./DecisionWorkspace";


export default function CandidateTable() {
  const { rankedCandidates } = useJob();

  const [search, setSearch] = useState("");

  const data = rankedCandidates?.length ? rankedCandidates : [];

  const filteredCandidates = data.filter((candidate) =>
    candidate.name.toLowerCase().includes(search.toLowerCase())
  );
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  return (
    <div className="bg-white border border-slate-200 shadow-sm rounded-xl p-6">

      {/* Header */}

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-2xl font-semibold text-slate-800">
          Top Ranked Candidates
        </h2>

        <div className="flex items-center gap-2 border border-slate-300 rounded-lg px-3 py-2 w-72">

          <Search size={18} className="text-slate-500" />

          <input
            type="text"
            placeholder="Search candidate..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="outline-none w-full text-sm"
          />

        </div>

      </div>

      {/* Table */}

      <table className="w-full">

        <thead>

          <tr className="border-b border-slate-300 text-left">

            <th className="py-3">Rank</th>
            <th>Name</th>
            <th>Score</th>
            <th>Gem</th>
            <th>Action</th>
            <th>Status</th>

          </tr>

        </thead>

        <tbody>

          {filteredCandidates.length === 0 ? (

            <tr>

              <td
                colSpan="5"
                className="text-center py-8 text-slate-500"
              >
                No Candidate Found
              </td>

            </tr>

          ) : (

            filteredCandidates.map((c, idx) => (

              <tr
                key={idx}
                className="border-b border-slate-200 hover:bg-slate-50 transition"
              >

                <td className="py-4 font-medium">
                  #{idx + 1}
                </td>

                <td className="font-medium text-slate-700">
                  {c.name}
                </td>

                <td>

                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">

                    {c.score}%

                  </span>

                </td>

                <td>

                  {c.score >= 90 ? (
                    <Star
                      size={18}
                      className="text-yellow-500 fill-yellow-500"
                    />
                  ) : (
                    "-"
                  )}

                </td>

                <td>

                  <button
  onClick={() => setSelectedCandidate(c)}
  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
>
  <Eye size={16} />
  View
</button>

                </td>
                <td>
   {c.status === "Shortlisted" && (
      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
         Shortlisted
      </span>
   )}

   {c.status === "Interview" && (
      <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">
         Interview
      </span>
   )}

   {c.status === "Rejected" && (
      <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full">
         Rejected
      </span>
   )}

   {!c.status && (
      <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full">
         Pending
      </span>
   )}
</td>

              </tr>

            ))

          )}

        </tbody>

      </table>
      {selectedCandidate && (
  <DecisionWorkspace
    candidate={selectedCandidate}
    onClose={() => setSelectedCandidate(null)}
  />
)}

    </div>
  );
}