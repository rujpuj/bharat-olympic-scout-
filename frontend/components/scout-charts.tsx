"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

const scoutingTrend = [
  { month: "Jan", athletes: 420, shortlisted: 42 },
  { month: "Feb", athletes: 610, shortlisted: 64 },
  { month: "Mar", athletes: 840, shortlisted: 91 },
  { month: "Apr", athletes: 1180, shortlisted: 128 },
  { month: "May", athletes: 1460, shortlisted: 166 },
  { month: "Jun", athletes: 1900, shortlisted: 218 }
];

const sportDistribution = [
  { sport: "Athletics", value: 38 },
  { sport: "Boxing", value: 22 },
  { sport: "Archery", value: 18 },
  { sport: "Hockey", value: 14 },
  { sport: "Wrestling", value: 8 }
];

export function PipelineChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={scoutingTrend}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1d7b8" />
        <XAxis dataKey="month" stroke="#06038d" />
        <YAxis stroke="#06038d" />
        <Tooltip />
        <Area type="monotone" dataKey="athletes" stroke="#138808" fill="#dff4e4" />
        <Area type="monotone" dataKey="shortlisted" stroke="#ff9933" fill="#ffe6cc" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function SportMixChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={sportDistribution}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1d7b8" />
        <XAxis dataKey="sport" stroke="#06038d" />
        <YAxis stroke="#06038d" />
        <Tooltip />
        <Bar dataKey="value" fill="#138808" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
