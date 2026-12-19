import { PieChart, Pie, Cell, Legend, ResponsiveContainer } from "recharts";

function OverallChart({ records }) {
  const totalIntake = records.reduce((sum, r) => sum + r.calorieIntake, 0);
  const totalBurned = records.reduce((sum, r) => sum + r.calorieBurned, 0);
  const hasData = totalIntake + totalBurned > 0;

  const data = hasData
    ? [
        { name: "Intake", value: totalIntake },
        { name: "Burned", value: totalBurned },
      ]
    : [{ name: "No data", value: 1 }];

  const colors = hasData ? ["#a020f0", "#f0983a"] : ["#8a8a8a"];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          outerRadius={90}
          label={hasData ? ({ percent }) => `${(percent * 100).toFixed(0)}%` : false}
        >
          {data.map((item, index) => (
            <Cell key={item.name} fill={colors[index]} />
          ))}
        </Pie>
        {hasData && <Legend />}
      </PieChart>
    </ResponsiveContainer>
  );
}

export default OverallChart;