import { T, Num, Var } from "gt-next";
import { getGT } from "gt-next/server";
import { getLatestData, getTotalDownloads, categorizePackage, categoryColors, categoryLabels, PackageCategory, getPackageSlug } from "@/lib/data";
import { TopPackagesBar, PackageTreemap, CategoryBreakdown } from "@/components/Charts";
import Link from "next/link";

export default async function DashboardPage() {
  const gt = await getGT();
  const latestData = getLatestData();
  const totalDownloads = getTotalDownloads();
  const latestDate = latestData[0]?.date;
  const packageCount = latestData.length;

  // Category stats
  const catStats: Record<PackageCategory, { count: number; downloads: number }> = {
    core: { count: 0, downloads: 0 },
    framework: { count: 0, downloads: 0 },
    tooling: { count: 0, downloads: 0 },
    internal: { count: 0, downloads: 0 },
  };
  latestData.forEach(d => {
    const cat = categorizePackage(d.package);
    catStats[cat].count++;
    catStats[cat].downloads += d.weekly_downloads;
  });

  return (
    <div className="space-y-8">
      {/* Hero stats */}
      <T>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
            <p className="text-sm text-gray-400 uppercase tracking-wide">Total Weekly Downloads</p>
            <p className="text-3xl font-bold text-white mt-2">
              <Num>{totalDownloads}</Num>
            </p>
            <p className="text-xs text-gray-500 mt-1">7-day rolling window</p>
          </div>
          <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
            <p className="text-sm text-gray-400 uppercase tracking-wide">Packages Tracked</p>
            <p className="text-3xl font-bold text-white mt-2">
              <Num>{packageCount}</Num>
            </p>
            <p className="text-xs text-gray-500 mt-1">Across the GT ecosystem</p>
          </div>
          <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
            <p className="text-sm text-gray-400 uppercase tracking-wide">Latest Snapshot</p>
            <p className="text-3xl font-bold text-white mt-2"><Var>{latestDate}</Var></p>
            <p className="text-xs text-gray-500 mt-1">Data updated daily</p>
          </div>
        </div>
      </T>

      {/* Top packages chart */}
      <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
        <T>
          <h2 className="text-lg font-semibold text-white mb-1">Top Packages by Weekly Downloads</h2>
          <p className="text-sm text-gray-400 mb-4">7-day rolling download counts</p>
        </T>
        <TopPackagesBar data={latestData} />
      </div>

      {/* Treemap + Category breakdown side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
          <T>
            <h2 className="text-lg font-semibold text-white mb-1">Ecosystem Overview</h2>
            <p className="text-sm text-gray-400 mb-4">Download share by package</p>
          </T>
          <PackageTreemap data={latestData} />
        </div>
        <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
          <T>
            <h2 className="text-lg font-semibold text-white mb-1">Downloads by Category</h2>
            <p className="text-sm text-gray-400 mb-4">Core, framework, tooling, and internal packages</p>
          </T>
          <CategoryBreakdown data={latestData} />
        </div>
      </div>

      {/* Package list by category */}
      <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
        <T>
          <h2 className="text-lg font-semibold text-white mb-4">All Packages</h2>
        </T>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {(Object.keys(catStats) as PackageCategory[]).map(cat => (
            <div key={cat}>
              <h3 className="text-sm font-medium uppercase tracking-wide mb-3" style={{ color: categoryColors[cat] }}>
                <Var>{categoryLabels[cat]}</Var>
              </h3>
              <div className="space-y-2">
                {latestData
                  .filter(d => categorizePackage(d.package) === cat)
                  .map(d => (
                    <Link
                      key={d.package}
                      href={`/packages/${getPackageSlug(d.package)}`}
                      className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-800 transition-colors group"
                    >
                      <span className="text-sm text-gray-300 group-hover:text-white truncate mr-2">
                        {d.package}
                      </span>
                      <span className="text-sm font-mono text-gray-500 group-hover:text-gray-300 whitespace-nowrap">
                        <Num>{d.weekly_downloads}</Num>
                      </span>
                    </Link>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Disclaimer */}
      <T>
        <p className="text-center text-xs text-gray-600 py-4">
          This is an example application built with General Translation to demonstrate internationalization. It is not a real service. Download data sourced from the npm registry.
        </p>
      </T>
    </div>
  );
}
