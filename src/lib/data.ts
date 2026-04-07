export interface DownloadEntry {
  date: string;
  package: string;
  weekly_downloads: number;
}

export const downloadData: DownloadEntry[] = [
  { date: "2026-04-07", package: "@generaltranslation/codex", weekly_downloads: 6 },
  { date: "2026-04-07", package: "@generaltranslation/compiler", weekly_downloads: 42863 },
  { date: "2026-04-07", package: "@generaltranslation/gt-next-lint", weekly_downloads: 559 },
  { date: "2026-04-07", package: "@generaltranslation/mcp", weekly_downloads: 199 },
  { date: "2026-04-07", package: "@generaltranslation/next-internal", weekly_downloads: 41330 },
  { date: "2026-04-07", package: "@generaltranslation/python-extractor", weekly_downloads: 10801 },
  { date: "2026-04-07", package: "@generaltranslation/react-core", weekly_downloads: 45505 },
  { date: "2026-04-07", package: "@generaltranslation/react-core-linter", weekly_downloads: 1758 },
  { date: "2026-04-07", package: "@generaltranslation/supported-locales", weekly_downloads: 47893 },
  { date: "2026-04-07", package: "generaltranslation", weekly_downloads: 54832 },
  { date: "2026-04-07", package: "gt", weekly_downloads: 13384 },
  { date: "2026-04-07", package: "gt-i18n", weekly_downloads: 47149 },
  { date: "2026-04-07", package: "gt-next", weekly_downloads: 42173 },
  { date: "2026-04-07", package: "gt-node", weekly_downloads: 1895 },
  { date: "2026-04-07", package: "gt-react", weekly_downloads: 46594 },
  { date: "2026-04-07", package: "gt-react-native", weekly_downloads: 1443 },
  { date: "2026-04-07", package: "gt-remark", weekly_downloads: 45911 },
  { date: "2026-04-07", package: "gt-sanity", weekly_downloads: 442 },
  { date: "2026-04-07", package: "gt-tanstack-start", weekly_downloads: 381 },
  { date: "2026-04-07", package: "gtx-cli", weekly_downloads: 40560 },
  { date: "2026-04-07", package: "locadex", weekly_downloads: 719 },
];

// Helpers
export function getLatestData() {
  const dates = [...new Set(downloadData.map(d => d.date))].sort().reverse();
  const latestDate = dates[0];
  return downloadData.filter(d => d.date === latestDate).sort((a, b) => b.weekly_downloads - a.weekly_downloads);
}

export function getTotalDownloads() {
  const latest = getLatestData();
  return latest.reduce((sum, d) => sum + d.weekly_downloads, 0);
}

export function getPackageNames() {
  return [...new Set(downloadData.map(d => d.package))].sort();
}

export function getPackageSlug(name: string) {
  return name.replace(/@/g, '').replace(/\//g, '-');
}

export function getPackageFromSlug(slug: string) {
  return downloadData.find(d => getPackageSlug(d.package) === slug)?.package || slug;
}

export function getPackageHistory(packageName: string) {
  return downloadData
    .filter(d => d.package === packageName)
    .sort((a, b) => a.date.localeCompare(b.date));
}

// Categorize packages
export type PackageCategory = 'core' | 'framework' | 'tooling' | 'internal';

export function categorizePackage(name: string): PackageCategory {
  if (name.startsWith('@generaltranslation/')) return 'internal';
  if (['gt-next', 'gt-react', 'gt-react-native', 'gt-tanstack-start', 'gt-remark', 'gt-sanity'].includes(name)) return 'framework';
  if (['gtx-cli', 'locadex', 'gt-node'].includes(name)) return 'tooling';
  return 'core';
}

export const categoryColors: Record<PackageCategory, string> = {
  core: '#6366f1',
  framework: '#22d3ee',
  tooling: '#f59e0b',
  internal: '#64748b',
};

export const categoryLabels: Record<PackageCategory, string> = {
  core: 'Core',
  framework: 'Framework Integrations',
  tooling: 'Developer Tools',
  internal: 'Internal Packages',
};
