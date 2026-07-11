export default function CandidateFilters({
  search,
  setSearch,
  minScore,
  setMinScore,
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-5 mb-8">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        <div>
          <label className="text-sm font-medium text-slate-600">
            Search Candidate
          </label>

          <input
            type="text"
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="mt-2 w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-slate-600">
            Minimum Score
          </label>

          <select
            value={minScore}
            onChange={(e) => setMinScore(Number(e.target.value))}
            className="mt-2 w-full border rounded-lg px-4 py-2"
          >
            <option value={0}>All Candidates</option>
            <option value={60}>60+</option>
            <option value={70}>70+</option>
            <option value={80}>80+</option>
            <option value={90}>90+</option>
          </select>
        </div>

      </div>

    </div>
  );
}