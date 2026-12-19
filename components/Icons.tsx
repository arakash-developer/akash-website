// Inline SVG icons (no icon library needed)
import type { ReactNode } from 'react';

type P = { className?: string };

export const WindowsIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M3 5.5l7.5-1v7H3zm0 13l7.5 1v-7H3zM11.5 4.4L21 3v8.5h-9.5zm0 15.2L21 21v-8.5h-9.5z" /></svg>
);
export const AndroidIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M7 9h10v8a1 1 0 0 1-1 1h-1v3h-2v-3h-2v3H9v-3H8a1 1 0 0 1-1-1zm-2 0h1.5v6H5zm12.5 0H19v6h-1.5zM8.2 3.6l1 1.5A5.4 5.4 0 0 1 12 4.5c1 0 2 .2 2.8.6l1-1.5.6.4-1 1.5A5 5 0 0 1 17 8.5H7a5 5 0 0 1 1.6-3.5l-1-1.5zM10 6.5a.6.6 0 1 0 0 1.2.6.6 0 0 0 0-1.2zm4 0a.6.6 0 1 0 0 1.2.6.6 0 0 0 0-1.2z" /></svg>
);
export const DownloadIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M10 3h4v6h4l-6 6-6-6h4zM4 19h16v2H4z" /></svg>
);

export const FeatureIcons: Record<string, ReactNode> = {
  play: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4l14 8-14 8z" /></svg>,
  clip: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 3h6a1 1 0 0 1 1 1v1h2a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2V4a1 1 0 0 1 1-1zm0 2v2h6V5zm-1 6v2h8v-2zm0 4v2h6v-2z" /></svg>,
  file: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 2h8l6 6v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm7 1.5V9h5.5z" /></svg>,
  sound: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9h4l5-4v14l-5-4H4z" /><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>,
  display: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 4h18a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-7v2h3v2H7v-2h3v-2H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zm1 2v9h16V6z" /></svg>,
  power: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 2v10M6.3 5.7a8 8 0 1 0 11.4 0" /></svg>,
  update: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5" /></svg>,
  shield: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5z" /></svg>
};
