export default function InsightCard({
  title,
  value,
  description,
  color,
}) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">

      <div
        className={`w-3 h-3 rounded-full ${color} mb-4`}
      ></div>

      <h3 className="text-lg font-semibold text-slate-800">
        {title}
      </h3>

      <h1 className="text-3xl font-bold mt-3 text-slate-900">
        {value}
      </h1>

      <p className="text-slate-500 mt-3">
        {description}
      </p>

    </div>
  );
}