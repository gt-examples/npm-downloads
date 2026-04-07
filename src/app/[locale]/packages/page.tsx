import { T, Num, Branch } from "gt-next";
import { fetchAllWeeklyDownloads, categorizePackage, categoryColors, getPackageSlug, PackageCategory } from "@/lib/data";
import Link from "next/link";

export default async function PackagesPage() {
  const weeklyData = await fetchAllWeeklyDownloads();
  const maxDownloads = weeklyData[0]?.downloads ?? 1;

  return (
    <div className="space-y-8">
      <T>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">All Packages</h1>
          <p className="text-gray-500 mt-1">Browse all General Translation npm packages and their weekly download counts.</p>
        </div>
      </T>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {weeklyData.map((d) => {
          const cat = categorizePackage(d.package);
          return (
            <Link
              key={d.package}
              href={`/packages/${getPackageSlug(d.package)}`}
              className="rounded-xl p-5 border border-gray-200 hover:border-gray-300 transition-all group bg-white"
            >
              <div className="flex items-start justify-between">
                <div className="min-w-0 flex-1">
                  <p className="text-gray-900 font-medium group-hover:text-indigo-600 transition-colors truncate text-sm">
                    {d.package}
                  </p>
                  <span
                    className="inline-block text-xs font-medium px-2 py-0.5 rounded-full mt-2"
                    style={{ backgroundColor: categoryColors[cat] + "15", color: categoryColors[cat] }}
                  >
                    <T><Branch branch={cat} core={<>Core</>} framework={<>Framework</>} tooling={<>Tooling</>} internal={<>Internal</>} /></T>
                  </span>
                </div>
                <div className="text-right ml-4">
                  <p className="text-xl font-bold text-gray-900">
                    <Num>{d.downloads}</Num>
                  </p>
                  <T>
                    <p className="text-xs text-gray-400">/ week</p>
                  </T>
                </div>
              </div>
              <div className="mt-4 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${Math.max(2, (d.downloads / maxDownloads) * 100)}%`,
                    backgroundColor: categoryColors[cat],
                  }}
                />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
