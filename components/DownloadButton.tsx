'use client';

import { useEffect, useState } from 'react';
import { getDownloads, mb, RELEASES_PAGE, type Download } from '@/lib/releases';
import { AndroidIcon, DownloadIcon, WindowsIcon } from './Icons';

type Props = {
  platform: 'windows' | 'android';
  /** "hero": big buttons at the top, "card": inside the download cards */
  variant: 'hero' | 'card';
  primary?: boolean;
};

const TEXT = {
  windows: { hero: 'Download for Windows', card: 'Download .exe', fallback: { hero: 'Desktop app', card: 'Windows 10 / 11, 64-bit' } },
  android: { hero: 'Download for Android', card: 'Download .apk', fallback: { hero: 'Phone app (APK)', card: 'Android 8.0 or newer' } }
};

/** Button that links to the newest release file and shows its version and size. */
export default function DownloadButton({ platform, variant, primary }: Props) {
  const [dl, setDl] = useState<Download | null>(null);
  const [isAndroid, setIsAndroid] = useState(false);

  useEffect(() => {
    getDownloads().then((d) => setDl(d[platform]));
    setIsAndroid(/Android/i.test(navigator.userAgent));
  }, [platform]);

  // In the hero, an Android phone gets the Android button highlighted instead of Windows
  const highlighted = variant === 'hero' ? (isAndroid ? platform === 'android' : platform === 'windows') : primary;
  const t = TEXT[platform];
  const sub = dl
    ? variant === 'hero'
      ? `Version ${dl.version} · ${mb(dl.size)}`
      : `${t.fallback.card} · ${mb(dl.size)}`
    : t.fallback[variant];
  const Icon = variant === 'card' ? DownloadIcon : platform === 'windows' ? WindowsIcon : AndroidIcon;

  return (
    <a
      className={'btn' + (highlighted ? ' primary' : '')}
      href={dl ? dl.url : RELEASES_PAGE}
      style={variant === 'hero' && isAndroid && platform === 'android' ? { order: -1 } : undefined}
    >
      <Icon />
      <span>
        {t[variant]}
        <small>{sub}</small>
      </span>
    </a>
  );
}

/** "Version 1.0.0" label for a download card. */
export function VersionLabel({ platform, fallback }: { platform: 'windows' | 'android'; fallback: string }) {
  const [v, setV] = useState<string | null>(null);
  useEffect(() => { getDownloads().then((d) => setV(d[platform]?.version ?? null)); }, [platform]);
  return <div className="ver">{v ? `Version ${v}` : fallback}</div>;
}
