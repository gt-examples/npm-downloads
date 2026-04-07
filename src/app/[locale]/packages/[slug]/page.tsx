import { T, Num, Var, Branch } from "gt-next";
import { getLatestData, getPackageFromSlug, getPackageSlug, categorizePackage, categoryColors, getPackageHistory } from "@/lib/data";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  const data = getLatestData();
  return data.map(d => ({ slug: getPackageSlug(d.package) }));
}

export default async function PackageDetailPage({ params }: { params: Promise<{ slug: string; locale: string }> }) {
  const { slug } = await params;
  const packageName = getPackageFromSlug(slug);
  const latestData = getLatestData();
  const pkg = latestData.find(d => d.package === packageName);
  if (!pkg) return notFound();

  const cat = categorizePackage(packageName);
  const rank = latestData.findIndex(d => d.package === packageName) + 1;
  const totalDownloads = latestData.reduce((sum, d) => sum + d.weekly_downloads, 0);
  const share = ((pkg.weekly_downloads / totalDownloads) * 100).toFixed(1);
  const history = getPackageHistory(packageName);

  // Find related packages (same category)
  const related = latestData
    .filter(d => categorizePackage(d.package) === cat && d.package !== packageName)
    .slice(0, 5);

  return (
    <div className="space-y-8">
      <div>
        <Link href="/packages" className="text-indigo-400 hover:text-indigo-300 text-sm mb-4 inline-block">
          <T>&larr; All Packages</T>
        </Link>
        <div className="flex items-center gap-3 mt-2">
          <h1 className="text-2xl font-bold text-white">{packageName}</h1>
          <span
            className="text-xs font-medium px-2 py-0.5 rounded-full"
            style={{ backgroundColor: categoryColors[cat] + "20", color: categoryColors[cat] }}
          >
            <T><Branch branch={cat} core={<>Core</>} framework={<>Framework</>} tooling={<>Tooling</>} internal={<>Internal</>} /></T>
          </span>
        </div>
      </div>

      <T>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gray-900 rounded-xl p-5 border border-gray-800">
            <p className="text-sm text-gray-400">Weekly Downloads</p>
            <p className="text-2xl font-bold text-white mt-1">
              <Num>{pkg.weekly_downloads}</Num>
            </p>
            <p className="text-xs text-gray-500 mt-1">7-day rolling</p>
          </div>
          <div className="bg-gray-900 rounded-xl p-5 border border-gray-800">
            <p className="text-sm text-gray-400">Ecosystem Rank</p>
            <p className="text-2xl font-bold text-white mt-1">
              #<Num>{rank}</Num>
            </p>
            <p className="text-xs text-gray-500 mt-1">of <Num>{latestData.length}</Num> packages</p>
          </div>
          <div className="bg-gray-900 rounded-xl p-5 border border-gray-800">
            <p className="text-sm text-gray-400">Download Share</p>
            <p className="text-2xl font-bold text-white mt-1"><Var>{share}</Var>%</p>
            <p className="text-xs text-gray-500 mt-1">of total ecosystem</p>
          </div>
          <div className="bg-gray-900 rounded-xl p-5 border border-gray-800">
            <p className="text-sm text-gray-400">npm</p>
            <a
              href={`https://www.npmjs.com/package/${packageName}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-400 hover:text-indigo-300 text-sm mt-2 inline-block"
            >
              View on npm &rarr;
            </a>
          </div>
        </div>
      </T>

      {/* Download bar visualization */}
      <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
        <T>
          <h2 className="text-lg font-semibold text-white mb-4">Download Volume</h2>
        </T>
        <div className="space-y-3">
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-400 w-32 truncate">{packageName}</span>
            <div className="flex-1 h-8 bg-gray-800 rounded-lg overflow-hidden relative">
              <div
                className="h-full rounded-lg transition-all flex items-center justify-end pr-3"
                style={{
                  width: `${Math.max(5, (pkg.weekly_downloads / latestData[0].weekly_downloads) * 100)}%`,
                  backgroundColor: categoryColors[cat],
                }}
              >
                <span className="text-xs font-mono text-white font-bold">
                  <Num>{pkg.weekly_downloads}</Num>
                </span>
              </div>
            </div>
          </div>
          <T>
            <p className="text-xs text-gray-500">
              Compared to top package (<Var>{latestData[0].package}</Var>: <Num>{latestData[0].weekly_downloads}</Num> weekly downloads)
            </p>
          </T>
        </div>
      </div>

      {/* Related packages */}
      {related.length > 0 && (
        <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
          <T>
            <h2 className="text-lg font-semibold text-white mb-4">Related Packages</h2>
          </T>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {related.map(d => (
              <Link
                key={d.package}
                href={`/packages/${getPackageSlug(d.package)}`}
                className="flex items-center justify-between p-3 rounded-lg bg-gray-800/50 hover:bg-gray-800 transition-colors"
              >
                <span className="text-sm text-gray-300 truncate mr-2">{d.package}</span>
                <span className="text-sm font-mono text-gray-500 whitespace-nowrap">
                  <Num>{d.weekly_downloads}</Num>
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      <T>
        <p className="text-center text-xs text-gray-600 py-4">
          This is an example application built with General Translation to demonstrate internationalization. It is not a real service.
        </p>
      </T>
    </div>
  );
}
