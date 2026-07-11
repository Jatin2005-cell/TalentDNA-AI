import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

export default function ExperienceChart({ candidates }) {

  const data = [
    { name: "0-2 Years", value: 0 },
    { name: "3-5 Years", value: 0 },
    { name: "6-8 Years", value: 0 },
    { name: "9+ Years", value: 0 },
  ];

  candidates.forEach((candidate) => {

    const exp = Number(candidate.experience_years);

    if (exp <= 2) data[0].value++;
    else if (exp <= 5) data[1].value++;
    else if (exp <= 8) data[2].value++;
    else data[3].value++;

  });

  const COLORS = [
    "#3B82F6",
    "#10B981",
    "#F59E0B",
    "#8B5CF6",
  ];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>

        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          outerRadius={100}
          label
        >
          {data.map((entry, index) => (
            <Cell
              key={index}
              fill={COLORS[index]}
            />
          ))}
        </Pie>

        <Tooltip />
        <Legend />

      </PieChart>
    </ResponsiveContainer>
  );
}