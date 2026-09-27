import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  Tooltip,
} from "recharts";

const data = [
  { day: "Mon", progress: 15 },
  { day: "Tue", progress: 28 },
  { day: "Wed", progress: 45 },
  { day: "Thu", progress: 60 },
  { day: "Fri", progress: 70 },
  { day: "Sat", progress: 85 },
  { day: "Sun", progress: 100 },
];

function WeeklyProgressChart() {
  return (
    <div className="chart-card">

      <h2>Weekly Progress</h2>

      <ResponsiveContainer
        width="100%"
        height={260}
      >
        <LineChart data={data}>

          <XAxis dataKey="day" />

          <Tooltip />

          <Line
            dataKey="progress"
            stroke="#F97360"
            strokeWidth={4}
          />

        </LineChart>
      </ResponsiveContainer>

    </div>
  );
}

export default WeeklyProgressChart;