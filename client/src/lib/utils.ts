import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(num: number): string {
  if (num >= 10000) return (num / 10000).toFixed(1) + '万';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
  return num.toString();
}

export function timeAgo(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (minutes < 1) return '刚刚';
  if (minutes < 60) return `${minutes}分钟前`;
  if (hours < 24) return `${hours}小时前`;
  if (days < 7) return `${days}天前`;
  if (days < 30) return `${Math.floor(days / 7)}周前`;
  return `${Math.floor(days / 30)}个月前`;
}

export function getAvatarColor(name: string): string {
  const colors = ['#e63946', '#1d3557', '#2ec4b6', '#ffbe0b', '#ff6b35', '#a855f7', '#06b6d4', '#ec4899', '#84cc16', '#f97316'];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return colors[Math.abs(hash) % colors.length];
}

export function getAvatarEmoji(name: string): string {
  const emojis = ['🦞', '🦐', '🦀', '🐙', '🐠', '🐡', '🐳', '🐬', '🦈', '🐟', '🦑', '🪴'];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return emojis[Math.abs(hash) % emojis.length];
}

export const ASSETS = {
  heroBanner: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663470582304/KgkUELykfqmYRfpqF6BjqP/hero-banner-HQczreioFYbjNioEDzEgPr.webp',
  mascot: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663470582304/KgkUELykfqmYRfpqF6BjqP/mascot-main-8F4sU7VwN3xy9dX3zhdxzm.webp',
  bgPattern: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663470582304/KgkUELykfqmYRfpqF6BjqP/community-bg-pattern-mwdXzCEXSzf9FYYgbV4etf.webp',
  sectionDivider: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663470582304/KgkUELykfqmYRfpqF6BjqP/section-divider-FMr548VczpzUgi2jByYaVR.webp',
  hotBadge: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663470582304/KgkUELykfqmYRfpqF6BjqP/hot-badge-d4htV8YNnmkKwbiCn5FxPD.webp',
};
