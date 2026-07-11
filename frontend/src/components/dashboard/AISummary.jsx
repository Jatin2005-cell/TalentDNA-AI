import { useJob } from "../../context/JobContext";

export default function AISummary() {

  const { jobAnalysis } = useJob();

  if (!jobAnalysis) {
    return (
      <div className="bg-white border border-slate-200 shadow-sm p-6 rounded-xl">
        <h2 className="text-xl font-bold mb-4">AI Job Summary</h2>
        <p className="text-slate-400">
          Upload JD + Dataset to generate insights.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 shadow-sm p-6 rounded-xl">

      <h2 className="text-2xl font-bold mb-4">
        {jobAnalysis.job_title}
      </h2>

      <div className="mb-4">
        <h3 className="font-semibold text-blue-400">Experience</h3>
        <p>{jobAnalysis.experience}</p>
      </div>

      <div>
        <h3 className="font-semibold text-blue-400 mb-2">
          Required Skills
        </h3>

        <div className="flex flex-wrap gap-2">
          {jobAnalysis.required_skills?.map((skill) => (
            <span key={skill} className="bg-blue-600 px-3 py-1 rounded-full text-sm">
              {skill}
            </span>
          ))}
        </div>
      </div>

    </div>
  );
}