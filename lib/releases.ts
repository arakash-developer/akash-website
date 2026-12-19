// Finds the newest Akash downloads in the GitHub releases (runs in the browser,
// so the buttons always point at the latest version without rebuilding the site).

export const RELEASES_PAGE = 'https://github.com/arakash-developer/akashtv-app-host/releases';
const API = 'https://api.github.com/repos/arakash-developer/akashtv-app-host/releases?per_page=30';

export type Download = { version: string; url: string; size: number };
export type Downloads = { windows: Download | null; android: Download | null };

type Asset = { name: string; size: number; browser_download_url: string };
type Release = { draft: boolean; prerelease: boolean; assets: Asset[] };

const WIN = /^Akash-Setup-(\d+\.\d+\.\d+)\.exe$/;
const APK = /^Akash-(\d+\.\d+\.\d+)\.apk$/;

const parts = (v: string) => v.split('.').map(Number);
const newer = (a: string, b: string) => {
  const x = parts(a), y = parts(b);
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i];
  return false;
};

let cached: Promise<Downloads> | null = null;

/** One request per page load, shared by every download button. */
export function getDownloads(): Promise<Downloads> {
  if (!cached) {
    cached = fetch(API)
      .then((r) => r.json() as Promise<Release[]>)
      .then((releases) => {
        const out: Downloads = { windows: null, android: null };
        for (const rel of releases) {
          if (rel.draft || rel.prerelease) continue;
          for (const a of rel.assets) {
            for (const [key, re] of [['windows', WIN], ['android', APK]] as const) {
              const m = a.name.match(re);
              if (m && (!out[key] || newer(m[1], out[key]!.version))) {
                out[key] = { version: m[1], url: a.browser_download_url, size: a.size };
              }
            }
          }
        }
        return out;
      })
      .catch(() => ({ windows: null, android: null }));
  }
  return cached;
}

export const mb = (b: number) => (b / 1048576).toFixed(b > 10485760 ? 0 : 1) + ' MB';

/** Prefix for files in /public when the site lives in a sub-folder (GitHub Pages). */
export const asset = (p: string) => (process.env.NEXT_PUBLIC_BASE_PATH || '') + p;
