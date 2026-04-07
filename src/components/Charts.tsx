"use client";

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, Cell,
} from "recharts";
import { PackageWeekly, categorizePackage, categoryColors, PackageCategory } from "@/lib/data";
import type { DailyDownload } from "@/lib/data";

const COLORS = [
  "#6366f1", "#0ea5e9", "#f59e0b", "#ef4444", "#10b981",
  "#8b5cf6", "#f97316", "#06b6d4", "#ec4899", "#84cc16",
  "#14b8a6", "#a855f7", "#eab308", "#3b82f6", "#f43f5e",
  "#22c55e", "#e879f9", "#0ea5e9", "#fb923c", "#64748b", "#d946ef",
];

const tooltipStyle = {
  backgroundColor: "#fff",
  border: "1px solid #e5e7eb",
  borderRadius: "8px",
  boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
};

export function TopPackagesBar({ data }: { data: PackageWeekly[] }) {
  const top10 = data.slice(0, 10).map((d, i) => ({
    name: d.package.replace("@generaltranslation/", "@gt/"),
    downloads: d.downloads,
    fill: COLORS[i % COLORS.length],
  }));

  return (
    <ResponsiveContainer width="100%" height={380}>
      <BarChart data={top10} layout="vertical" margin={{ left: 20, right: 30, top: 5, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
        <XAxis type="number" stroke="#94a3b8" tick={{ fontSize: 12 }} tickFormatter={(v: number) => v >= 1000 ? `${(v / 1000).toFixed(0)}k` : String(v)} />
        <YAxis type="category" dataKey="name" stroke="#94a3b8" width={140} tick={{ fontSize: 12 }} />
        <Tooltip
          contentStyle={tooltipStyle}
          formatter={(value: any) => [Number(value).toLocaleString(), "Weekly Downloads"]}
        />
        <Bar dataKey="downloads" radius={[0, 4, 4, 0]}>
          {top10.map((entry, i) => (
            <Cell key={i} fill={entry.fill} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function CategoryBreakdown({ data }: { data: PackageWeekly[] }) {
  const categories: Record<PackageCategory, number> = { core: 0, framework: 0, tooling: 0, internal: 0 };
  data.forEach((d) => {
    categories[categorizePackage(d.package)] += d.downloads;
  });

  const chartData = Object.entries(categories).map(([cat, downloads]) => ({
    name: cat.charAt(0).toUpperCase() + cat.slice(1),
    downloads,
    fill: categoryColors[cat as PackageCategory],
  }));

  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={chartData} margin={{ top: 5, right: 30, bottom: 5, left: 10 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
        <XAxis dataKey="name" stroke="#94a3b8" tick={{ fontSize: 12 }} />
        <YAxis stroke="#94a3b8" tick={{ fontSize: 12 }} tickFormatter={(v: number) => v >= 1000 ? `${(v / 1000).toFixed(0)}k` : String(v)} />
        <Tooltip
          contentStyle={tooltipStyle}
          formatter={(value: any) => [Number(value).toLocaleString(), "Weekly Downloads"]}
        />
        <Bar dataKey="downloads" radius={[4, 4, 0, 0]}>
          {chartData.map((entry, i) => (
            <Cell key={i} fill={entry.fill} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function DailyChart({ data, color }: { data: DailyDownload[]; color: string }) {
  const chartData = data.map((d) => ({
    date: d.day.slice(5), // MM-DD
    downloads: d.downloads,
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={chartData} margin={{ top: 5, right: 30, bottom: 5, left: 10 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
        <XAxis dataKey="date" stroke="#94a3b8" tick={{ fontSize: 11 }} />
        <YAxis stroke="#94a3b8" tick={{ fontSize: 12 }} tickFormatter={(v: number) => v >= 1000 ? `${(v / 1000).toFixed(0)}k` : String(v)} />
        <Tooltip
          contentStyle={tooltipStyle}
          formatter={(value: any) => [Number(value).toLocaleString(), "Downloads"]}
        />
        <Area type="monotone" dataKey="downloads" stroke={color} fill={color} fillOpacity={0.1} strokeWidth={2} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function ComparisonChart({ packages, data }: { packages: string[]; data: PackageWeekly[] }) {
  const filtered = data.filter((d) => packages.includes(d.package)).map((d, i) => ({
    name: d.package.replace("@generaltranslation/", "@gt/"),
    downloads: d.downloads,
    fill: COLORS[i % COLORS.length],
  }));

  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={filtered} margin={{ left: 20, right: 30, top: 5, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
        <XAxis dataKey="name" stroke="#94a3b8" angle={-45} textAnchor="end" height={100} tick={{ fontSize: 11 }} />
        <YAxis stroke="#94a3b8" tick={{ fontSize: 12 }} tickFormatter={(v: number) => v >= 1000 ? `${(v / 1000).toFixed(0)}k` : String(v)} />
        <Tooltip
          contentStyle={tooltipStyle}
          formatter={(value: any) => [Number(value).toLocaleString(), "Weekly Downloads"]}
        />
        <Bar dataKey="downloads" radius={[4, 4, 0, 0]}>
          {filtered.map((entry, i) => (
            <Cell key={i} fill={entry.fill} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
