export default function JobInfoCard({
  title,
  value,
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">

      <p className="text-slate-500 text-sm">
        {title}
      </p>

      <h2 className="text-2xl font-bold text-slate-800 mt-2">
        {value}
      </h2>

    </div>
  );
}