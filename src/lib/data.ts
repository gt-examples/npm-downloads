const PACKAGES = [
  "@generaltranslation/codex",
  "@generaltranslation/compiler",
  "@generaltranslation/gt-next-lint",
  "@generaltranslation/mcp",
  "@generaltranslation/next-internal",
  "@generaltranslation/python-extractor",
  "@generaltranslation/react-core",
  "@generaltranslation/react-core-linter",
  "@generaltranslation/supported-locales",
  "generaltranslation",
  "gt",
  "gt-i18n",
  "gt-next",
  "gt-node",
  "gt-react",
  "gt-react-native",
  "gt-remark",
  "gt-sanity",
  "gt-tanstack-start",
  "gtx-cli",
  "locadex",
];

export type PackageCategory = "core" | "framework" | "tooling" | "internal";

export function categorizePackage(name: string): PackageCategory {
  if (name.startsWith("@generaltranslation/")) return "internal";
  if (["gt-next", "gt-react", "gt-react-native", "gt-tanstack-start", "gt-remark", "gt-sanity"].includes(name)) return "framework";
  if (["gtx-cli", "locadex", "gt-node"].includes(name)) return "tooling";
  return "core";
}

export const categoryColors: Record<PackageCategory, string> = {
  core: "#6366f1",
  framework: "#0ea5e9",
  tooling: "#f59e0b",
  internal: "#64748b",
};

export const categoryLabels: Record<PackageCategory, string> = {
  core: "Core",
  framework: "Framework Integrations",
  tooling: "Developer Tools",
  internal: "Internal Packages",
};

export interface PackageWeekly {
  package: string;
  downloads: number;
}

export interface DailyDownload {
  day: string;
  downloads: number;
}

export interface PackageDaily {
  package: string;
  start: string;
  end: string;
  downloads: DailyDownload[];
}

function encodePackageName(name: string): string {
  return name.replace(/@/g, "%40").replace(/\//g, "%2F");
}

export function getPackageSlug(name: string): string {
  return name.replace(/@/g, "").replace(/\//g, "-");
}

export function getPackageNames(): string[] {
  return [...PACKAGES].sort();
}

export function slugToPackage(slug: string): string | undefined {
  return PACKAGES.find((p) => getPackageSlug(p) === slug);
}

// Fetch weekly downloads for all packages (bulk endpoint)
export async function fetchAllWeeklyDownloads(): Promise<PackageWeekly[]> {
  // Split into scoped and unscoped — bulk endpoint doesn't support scoped
  const scoped = PACKAGES.filter((p) => p.startsWith("@"));
  const unscoped = PACKAGES.filter((p) => !p.startsWith("@"));

  const results: PackageWeekly[] = [];

  // Bulk fetch unscoped
  if (unscoped.length > 0) {
    const url = `https://api.npmjs.org/downloads/point/last-week/${unscoped.join(",")}`;
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (res.ok) {
      const data = await res.json();
      for (const pkg of unscoped) {
        const entry = data[pkg];
        if (entry) {
          results.push({ package: pkg, downloads: entry.downloads });
        }
      }
    }
  }

  // Fetch scoped individually
  for (const pkg of scoped) {
    try {
      const url = `https://api.npmjs.org/downloads/point/last-week/${encodePackageName(pkg)}`;
      const res = await fetch(url, { next: { revalidate: 3600 } });
      if (res.ok) {
        const data = await res.json();
        results.push({ package: pkg, downloads: data.downloads });
      }
    } catch {
      // skip failed
    }
  }

  return results.sort((a, b) => b.downloads - a.downloads);
}

// Fetch daily downloads for a single package (last month)
export async function fetchDailyDownloads(packageName: string): Promise<PackageDaily | null> {
  try {
    const url = `https://api.npmjs.org/downloads/range/last-month/${encodePackageName(packageName)}`;
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    const data = await res.json();
    return {
      package: data.package,
      start: data.start,
      end: data.end,
      downloads: data.downloads,
    };
  } catch {
    return null;
  }
}
