import MainLayout from "../layouts/MainLayout";
import { useJob } from "../context/JobContext";
import JobInfoCard from "../components/jobs/JobInfoCard";

export default function Jobs() {

  const {
    jobAnalysis,
    rankedCandidates,
    totalCandidates,
  } = useJob();

  const topCandidate =
    rankedCandidates.length > 0
      ? rankedCandidates[0].full_name
      : "-";

  const averageScore =
    rankedCandidates.length > 0
      ? (
          rankedCandidates.reduce(
            (sum, c) => sum + c.score,
            0
          ) / rankedCandidates.length
        ).toFixed(1)
      : 0;

  const shortlisted = rankedCandidates.filter(
    c => c.score >= 85
  ).length;

  return (

    <MainLayout>

      <div className="mb-8">

        <h1 className="text-4xl font-bold text-slate-800">
          Current Job Overview
        </h1>

        <p className="text-slate-500 mt-2">
          AI analysis of the uploaded Job Description.
        </p>

      </div>

      {/* Stats */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <JobInfoCard
          title="Candidates"
          value={totalCandidates}
        />

        <JobInfoCard
          title="Average Score"
          value={`${averageScore}%`}
        />

        <JobInfoCard
          title="Top Candidate"
          value={topCandidate}
        />

        <JobInfoCard
          title="Shortlisted"
          value={shortlisted}
        />

      </div>

      {/* Job Details */}

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-8 mt-8">

        <h2 className="text-2xl font-semibold mb-6">
          Job Details
        </h2>

        <div className="grid grid-cols-2 gap-6">

          <div>

            <p className="text-slate-500">
              Job Title
            </p>

            <h3 className="font-semibold text-lg">

              {jobAnalysis?.job_title || "-"}

            </h3>

          </div>

          <div>

            <p className="text-slate-500">
              Experience
            </p>

            <h3 className="font-semibold text-lg">

              {jobAnalysis?.experience || "-"}

            </h3>

          </div>

          <div>

            <p className="text-slate-500">
              Education
            </p>

            <h3 className="font-semibold text-lg">

              {jobAnalysis?.education || "-"}

            </h3>

          </div>

        </div>

        <div className="mt-8">

          <h3 className="text-xl font-semibold mb-4">

            Required Skills

          </h3>

          <div className="flex flex-wrap gap-3">

            {jobAnalysis?.required_skills?.map((skill) => (

              <span
                key={skill}
                className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full"
              >
                {skill}
              </span>

            ))}

          </div>

        </div>

      </div>

    </MainLayout>

  );

}