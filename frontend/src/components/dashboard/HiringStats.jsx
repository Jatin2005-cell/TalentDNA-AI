import {
  FileText,
  Database,
  BrainCircuit,
  UserCheck,
} from "lucide-react";

const steps = [
  {
    title: "Job Uploaded",
    icon: FileText,
    color: "bg-green-600",
  },
  {
    title: "Dataset Ready",
    icon: Database,
    color: "bg-blue-600",
  },
  {
    title: "AI Ranking",
    icon: BrainCircuit,
    color: "bg-white",
  },
  {
    title: "Interview Shortlist",
    icon: UserCheck,
    color: "bg-slate-700",
  },
];

export default function HiringStats() {
  return (
    <div className="bg-white border border-slate-200 shadow-sm p-6 rounded-xl">

      <h2 className="text-xl font-semibold text-slate-800 mb-6">
        Hiring Workflow
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

        {steps.map((step) => {

          const Icon = step.icon;

          return (
            <div
              key={step.title}
              className="bg-slate-200 rounded-xl p-5 text-center"
            >

              <div
                className={`${step.color} w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4`}
              >
                <Icon size={24}/>
              </div>

              <p className="font-semibold">
                {step.title}
              </p>

            </div>
          );

        })}

      </div>

    </div>
  );
}