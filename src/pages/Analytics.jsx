import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { day: "Mon", revenue: 500 },
  { day: "Tue", revenue: 900 },
  { day: "Wed", revenue: 1200 },
  { day: "Thu", revenue: 700 },
  { day: "Fri", revenue: 1600 },
];

const Analytics = () => {
  return (
    <div className="p-6 text-white">
      <h1 className="text-3xl font-bold mb-6">
        Analytics
      </h1>

      <div className="bg-zinc-900 p-6 rounded-xl">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line dataKey="revenue" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Analytics;