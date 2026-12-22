import React from "react";
import {
  Bar, BarChart, Cell, Line, LineChart, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";

const COLORS = ["#6366f1", "#22c55e", "#f59e0b", "#ef4444", "#06b6d4"];

const renderCells = (data) =>
  data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />);

const renderChart = (type, data) => {
  if (type === "line") {
    return (
      <LineChart data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="value" stroke={COLORS[0]} strokeWidth={3} />
      </LineChart>
    );
  }

  if (type === "pie") {
    return (
      <PieChart>
        <Tooltip />
        <Pie data={data} dataKey="value" nameKey="name" outerRadius={100} label>
          {renderCells(data)}
        </Pie>
      </PieChart>
    );
  }

  // Bar is the default
  return (
    <BarChart data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="value" radius={[6, 6, 0, 0]}>
        {renderCells(data)}
      </Bar>
    </BarChart>
  );
};

const RechartSetup = ({ charts }) => {
  if (!charts?.length) return null;

  return (
    <div className="space-y-8">
      {charts.map((chart, index) => (
        <div key={index} className="border border-gray-200 rounded-xl p-4 bg-white">
          <h4 className="font-semibold text-gray-800 mb-3">{chart.title}</h4>

          {chart.data?.length ? (
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                {renderChart(chart.type?.toLowerCase(), chart.data)}
              </ResponsiveContainer>
            </div>
          ) : (
            <p className="text-sm text-gray-500">No data is available for this chart.</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default RechartSetup;