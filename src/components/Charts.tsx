"use client";

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Treemap, Cell,
} from "recharts";
import { DownloadEntry, categorizePackage, categoryColors, PackageCategory, getPackageSlug } from "@/lib/data";
import Link from "next/link";

const COLORS = [
  "#6366f1", "#22d3ee", "#f59e0b", "#ef4444", "#10b981",
  "#8b5cf6", "#f97316", "#06b6d4", "#ec4899", "#84cc16",
  "#14b8a6", "#a855f7", "#eab308", "#3b82f6", "#f43f5e",
  "#22c55e", "#e879f9", "#0ea5e9", "#fb923c", "#64748b", "#d946ef",
];

export function TopPackagesBar({ data }: { data: DownloadEntry[] }) {
  const top10 = data.slice(0, 10).map((d, i) => ({
    name: d.package.replace("@generaltranslation/", "@gt/"),
    downloads: d.weekly_downloads,
    fill: COLORS[i % COLORS.length],
    slug: getPackageSlug(d.package),
  }));

  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={top10} layout="vertical" margin={{ left: 20, right: 30, top: 10, bottom: 10 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
        <XAxis type="number" stroke="#64748b" tickFormatter={(v: number) => v >= 1000 ? `${(v/1000).toFixed(0)}k` : String(v)} />
        <YAxis type="category" dataKey="name" stroke="#64748b" width={140} tick={{ fontSize: 12 }} />
        <Tooltip
          contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #334155", borderRadius: "8px" }}
          labelStyle={{ color: "#e2e8f0" }}
          itemStyle={{ color: "#e2e8f0" }}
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

export function PackageTreemap({ data }: { data: DownloadEntry[] }) {
  const treemapData = data.map((d, i) => ({
    name: d.package.replace("@generaltranslation/", "@gt/"),
    size: d.weekly_downloads,
    fill: COLORS[i % COLORS.length],
    slug: getPackageSlug(d.package),
  }));

  return (
    <ResponsiveContainer width="100%" height={350}>
      <Treemap
        data={treemapData}
        dataKey="size"
        aspectRatio={4 / 3}
        stroke="#0f172a"
        content={<CustomTreemapContent />}
      />
    </ResponsiveContainer>
  );
}

function CustomTreemapContent(props: any) {
  const { x, y, width, height, name, size } = props;
  if (width < 30 || height < 20) return null;
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} fill={props.fill || "#6366f1"} stroke="#0f172a" strokeWidth={2} rx={4} />
      {width > 60 && height > 35 && (
        <>
          <text x={x + 8} y={y + 18} fill="#fff" fontSize={11} fontWeight="600">
            {name}
          </text>
          <text x={x + 8} y={y + 33} fill="rgba(255,255,255,0.7)" fontSize={10}>
            {size >= 1000 ? `${(size / 1000).toFixed(1)}k` : size}
          </text>
        </>
      )}
    </g>
  );
}

export function CategoryBreakdown({ data }: { data: DownloadEntry[] }) {
  const categories: Record<PackageCategory, number> = { core: 0, framework: 0, tooling: 0, internal: 0 };
  data.forEach(d => {
    categories[categorizePackage(d.package)] += d.weekly_downloads;
  });

  const chartData = Object.entries(categories).map(([cat, downloads]) => ({
    name: cat.charAt(0).toUpperCase() + cat.slice(1),
    downloads,
    fill: categoryColors[cat as PackageCategory],
  }));

  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={chartData} margin={{ top: 10, right: 30, bottom: 10, left: 10 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
        <XAxis dataKey="name" stroke="#64748b" />
        <YAxis stroke="#64748b" tickFormatter={(v: number) => v >= 1000 ? `${(v/1000).toFixed(0)}k` : String(v)} />
        <Tooltip
          contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #334155", borderRadius: "8px" }}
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

export function ComparisonChart({ packages, data }: { packages: string[]; data: DownloadEntry[] }) {
  const filtered = data.filter(d => packages.includes(d.package)).map((d, i) => ({
    name: d.package.replace("@generaltranslation/", "@gt/"),
    downloads: d.weekly_downloads,
    fill: COLORS[i % COLORS.length],
  }));

  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={filtered} margin={{ left: 20, right: 30, top: 10, bottom: 10 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
        <XAxis dataKey="name" stroke="#64748b" angle={-45} textAnchor="end" height={100} tick={{ fontSize: 11 }} />
        <YAxis stroke="#64748b" tickFormatter={(v: number) => v >= 1000 ? `${(v/1000).toFixed(0)}k` : String(v)} />
        <Tooltip
          contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #334155", borderRadius: "8px" }}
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
