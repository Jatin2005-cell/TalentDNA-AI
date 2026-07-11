import MainLayout from "../layouts/MainLayout";
import HeroSection from "../components/dashboard/HeroSection";
import CandidateTable from "../components/candidates/CandidateTable";
import HiringStats from "../components/dashboard/HiringStats";
import AISummary from "../components/dashboard/AISummary";
import StatCard from "../components/dashboard/StatCard";
import JobUploadCard from "../components/upload/JobUploadCard";
import DatasetUploadCard from "../components/upload/DatasetUploadCard";

import { useJob } from "../context/JobContext";

import {
  Users,
  Star,
  Briefcase,
  BrainCircuit,
} from "lucide-react";

export default function Dashboard() {

const {
  jobAnalysis,
  rankedCandidates,
  totalCandidates,
} = useJob();

const topScore =
  rankedCandidates.length > 0
    ? Math.max(...rankedCandidates.map((c) => c.score))
    : 0;

const averageScore =
  rankedCandidates.length > 0
    ? (
        rankedCandidates.reduce((sum, c) => sum + c.score, 0) /
        rankedCandidates.length
      ).toFixed(1)
    : 0;

const hiddenGems = rankedCandidates.filter(
  (c) => c.score >= 90
).length;

  return (
    <MainLayout>

      <div className="mb-8">
        <h1 className="text-4xl font-bold">Welcome back 👋</h1>
        <p className="text-slate-400 mt-2">
          Rank the best candidates using AI Talent DNA.
        </p>
      </div>

      <HeroSection />

    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

  <StatCard
    title="Candidates"
    value={totalCandidates}
    color="bg-blue-600"
    icon={<Users />}
  />

  <StatCard
    title="Top Score"
    value={`${topScore}%`}
    color="bg-green-600"
    icon={<Star />}
  />

  <StatCard
    title="Average Score"
    value={`${averageScore}%`}
    color="bg-purple-600"
    icon={<Briefcase />}
  />

  <StatCard
    title="Hidden Gems"
    value={hiddenGems}
    color="bg-orange-600"
    icon={<BrainCircuit />}
  />

</div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <JobUploadCard />
        <DatasetUploadCard />
      </div>

      {jobAnalysis && (
        <div className="mt-8 bg-slate-900 rounded-xl p-6">
          <h2 className="text-2xl font-bold">{jobAnalysis.job_title}</h2>

          <h3 className="mt-4 font-semibold">Required Skills</h3>
          <ul className="list-disc ml-5">
            {jobAnalysis.required_skills?.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">
        <HiringStats />
        <AISummary />
      </div>

      <div className="mt-8">
        <CandidateTable />
      </div>

    </MainLayout>
  );
}
