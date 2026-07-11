import MainLayout from "../layouts/MainLayout";
import ScoreChart from "../components/analytics/ScoreChart";
import ExperienceChart from "../components/analytics/ExperienceChart";
import { useJob } from "../context/JobContext";
import {
  Users,
  Trophy,
  Gem,
  TrendingUp,
} from "lucide-react";

export default function Analytics() {
  const { rankedCandidates, totalCandidates } = useJob();

  // ------------------------
  // Calculations
  // ------------------------

  const topScore =
    rankedCandidates.length > 0
      ? Math.max(...rankedCandidates.map((c) => c.score))
      : 0;

  const averageScore =
    rankedCandidates.length > 0
      ? (
          rankedCandidates.reduce(
            (sum, c) => sum + c.score,
            0
          ) / rankedCandidates.length
        ).toFixed(1)
      : 0;

  const hiddenGems = rankedCandidates.filter(
    (c) => c.score >= 90
  ).length;

  return (
    <MainLayout>

      {/* Heading */}

      <div className="mb-8">

        <h1 className="text-4xl font-bold text-slate-800">
          Analytics Dashboard
        </h1>

        <p className="text-slate-500 mt-2">
          Candidate performance overview.
        </p>

      </div>

      {/* Stat Cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <div className="bg-white rounded-xl border shadow-sm p-6">

          <div className="flex justify-between">

            <div>

              <p className="text-slate-500">
                Total Candidates
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {totalCandidates}
              </h2>

            </div>

            <Users className="text-blue-600" size={34} />

          </div>

        </div>

        <div className="bg-white rounded-xl border shadow-sm p-6">

          <div className="flex justify-between">

            <div>

              <p className="text-slate-500">
                Highest Score
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {topScore}%
              </h2>

            </div>

            <Trophy className="text-yellow-500" size={34} />

          </div>

        </div>

        <div className="bg-white rounded-xl border shadow-sm p-6">

          <div className="flex justify-between">

            <div>

              <p className="text-slate-500">
                Average Score
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {averageScore}%
              </h2>

            </div>

            <TrendingUp className="text-green-600" size={34} />

          </div>

        </div>

        <div className="bg-white rounded-xl border shadow-sm p-6">

          <div className="flex justify-between">

            <div>

              <p className="text-slate-500">
                Hidden Gems
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {hiddenGems}
              </h2>

            </div>

            <Gem className="text-purple-600" size={34} />

          </div>

        </div>

      </div>

      {/* Upcoming Sections */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10">

        <div className="bg-white rounded-xl border shadow-sm p-6">

          <h2 className="text-xl font-semibold mb-4">
            Score Distribution
          </h2>

          <ScoreChart candidates={rankedCandidates} />

        </div>

        <div className="bg-white rounded-xl border shadow-sm p-6">

          <h2 className="text-xl font-semibold mb-4">
            Experience Distribution
          </h2>

          <ExperienceChart candidates={rankedCandidates} />

        </div>

      </div>

      <div className="bg-white rounded-xl border shadow-sm p-6 mt-8">

        <h2 className="text-xl font-semibold mb-4">

          Top Skills

        </h2>

        <div className="text-slate-400">

          Skills Table Coming Next →

        </div>

      </div>

    </MainLayout>
  );
}