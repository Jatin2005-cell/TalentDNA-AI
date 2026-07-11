import { Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-8 mb-8">

      <div className="flex justify-between items-center">

        <div>

          <div className="flex items-center gap-2 text-blue-600 font-medium mb-3">
            <Sparkles size={18} />
            <span>AI Powered Recruitment</span>
          </div>

          <h1 className="text-4xl font-bold text-slate-900">
            Discover Top Talent with AI
          </h1>

          <p className="text-slate-600 mt-4 max-w-2xl leading-7">
            Upload a Job Description and Candidate Dataset to intelligently
            rank applicants based on skills, experience, education and overall
            job fit.
          </p>

          <div className="flex gap-4 mt-8">

            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition">
              Upload Job
            </button>

            <button className="border border-slate-300 text-slate-700 hover:bg-slate-100 px-6 py-3 rounded-xl font-semibold transition">
              Start Ranking
            </button>

          </div>

        </div>

        <div className="hidden lg:flex">

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 text-center min-w-[220px]">

            <h2 className="text-5xl font-bold text-blue-600">
              100+
            </h2>

            <p className="text-slate-500 mt-2">
              Candidate Profiles
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}