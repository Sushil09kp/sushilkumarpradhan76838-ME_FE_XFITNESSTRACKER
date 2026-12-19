import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
  } from "recharts";
  
  function WeeklyChart({ data }) {
    return (
      <div className="chart-box">
        <h2>Weekly Health Trends:</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" tick={{ fill: "#fff" }} />
            <YAxis tick={{ fill: "#fff" }} />
            <Tooltip />
            <Legend />
            <Bar dataKey="calorieIntake" fill="#8884d8" />
            <Bar dataKey="calorieBurned" fill="#82ca9d" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }
  
  export default WeeklyChart;