import { useState } from "react";

import MainLayout from "../layouts/MainLayout";
import CandidateCard from "../components/candidates/CandidateCard";
import CandidateModal from "../components/candidates/CandidateModal";
import CandidateFilters from "../components/candidates/CandidateFilters";

import { useJob } from "../context/JobContext";

export default function Candidates() {

  const { rankedCandidates } = useJob();

  const [selectedCandidate, setSelectedCandidate] =
    useState(null);

  const [search, setSearch] = useState("");
  const [minScore, setMinScore] = useState(0);  

  const filteredCandidates = rankedCandidates.filter((candidate) => {

  const name = candidate.full_name || "";

  const matchesName = name
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesScore = Number(candidate.score) >= minScore;

  return matchesName && matchesScore;
});

  return (

    <MainLayout>

      <div className="mb-8">

        <h1 className="text-4xl font-bold text-slate-800">
          Candidates
        </h1>

        <p className="text-slate-500 mt-2">
          Browse and review ranked candidates.
        </p>

      </div>
      <CandidateFilters
  search={search}
  setSearch={setSearch}
  minScore={minScore}
  setMinScore={setMinScore}
/>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {filteredCandidates.map((candidate) => (

          <CandidateCard
            key={candidate.candidate_id}
            candidate={candidate}
            onView={setSelectedCandidate}
          />

        ))}

      </div>

      {selectedCandidate && (

        <CandidateModal
          candidate={selectedCandidate}
          onClose={() => setSelectedCandidate(null)}
        />

      )}

    </MainLayout>

  );

}