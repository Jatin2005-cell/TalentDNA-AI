import MainLayout from "../layouts/MainLayout";
import { useJob } from "../context/JobContext";
import InsightCard from "../components/insights/InsightCard";

export default function AIInsights() {

  const { rankedCandidates } = useJob();

  const hiddenGems = rankedCandidates.filter(
    c => c.score >= 90
  ).length;

  const average =
    rankedCandidates.length
      ? (
          rankedCandidates.reduce(
            (a, b) => a + b.score,
            0
          ) / rankedCandidates.length
        ).toFixed(1)
      : 0;

  return (

    <MainLayout>

      <div className="mb-8">

        <h1 className="text-4xl font-bold text-slate-800">
          AI Insights
        </h1>

        <p className="text-slate-500 mt-2">
          AI-powered hiring recommendations and candidate intelligence.
        </p>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <InsightCard
          title="Average Candidate Score"
          value={`${average}%`}
          description="Overall quality of applicants."
          color="bg-green-500"
        />

        <InsightCard
          title="Hidden Gems"
          value={hiddenGems}
          description="Candidates who exceeded expectations."
          color="bg-purple-500"
        />

        <InsightCard
          title="AI Recommendation"
          value={
            rankedCandidates.length
              ? rankedCandidates[0].full_name
              : "-"
          }
          description="Top candidate recommended by AI."
          color="bg-blue-500"
        />

      </div>

     <div className="mt-8 bg-white rounded-xl border border-slate-200 shadow-sm p-6">

  <h2 className="text-2xl font-semibold text-slate-800">
    AI Hiring Recommendation
  </h2>

  <div className="mt-6 space-y-5">

    <div className="border-l-4 border-green-500 pl-4">
      <h3 className="font-semibold text-green-700">
        ✔ Shortlist Immediately
      </h3>

      <p className="text-slate-600 mt-1">
        Candidates with a TalentDNA Score above <strong>85%</strong> are
        highly aligned with the job requirements and should be shortlisted
        for technical interviews.
      </p>
    </div>

    <div className="border-l-4 border-yellow-500 pl-4">
      <h3 className="font-semibold text-yellow-700">
        ⭐ Keep Under Review
      </h3>

      <p className="text-slate-600 mt-1">
        Candidates scoring between <strong>70% and 85%</strong> possess
        strong potential but may require additional technical evaluation
        or skill assessment.
      </p>
    </div>

    <div className="border-l-4 border-red-500 pl-4">
      <h3 className="font-semibold text-red-700">
        ⚠ Not Recommended
      </h3>

      <p className="text-slate-600 mt-1">
        Candidates scoring below <strong>70%</strong> currently do not
        satisfy the essential job requirements and are not recommended
        for this hiring cycle.
      </p>
    </div>

    <div className="mt-8 bg-slate-50 border rounded-xl p-5">

      <h3 className="font-semibold text-slate-800 mb-3">
        AI Recruiter Note
      </h3>

      <p className="text-slate-600 leading-7">
        The TalentDNA engine evaluates candidates based on skills,
        experience, education, certifications and project portfolio.
        While the ranking provides a strong recommendation, final hiring
        decisions should also consider interviews, communication skills
        and cultural fit.
      </p>

    </div>

  </div>

</div>

    </MainLayout>

  );
}