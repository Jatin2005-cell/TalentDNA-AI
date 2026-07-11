import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function ScoreChart({ candidates }) {

  const ranges = [
    { range: "0-20", count: 0 },
    { range: "21-40", count: 0 },
    { range: "41-60", count: 0 },
    { range: "61-80", count: 0 },
    { range: "81-100", count: 0 },
  ];

  candidates.forEach((candidate) => {

    const score = candidate.score;

    if (score <= 20) ranges[0].count++;
    else if (score <= 40) ranges[1].count++;
    else if (score <= 60) ranges[2].count++;
    else if (score <= 80) ranges[3].count++;
    else ranges[4].count++;

  });

  return (

    <ResponsiveContainer width="100%" height={300}>

      <BarChart data={ranges}>

        <CartesianGrid strokeDasharray="3 3" />

        <XAxis dataKey="range" />

        <YAxis />

        <Tooltip />

        <Bar
          dataKey="count"
          fill="#2563eb"
          radius={[8,8,0,0]}
        />

      </BarChart>

    </ResponsiveContainer>

  );

}