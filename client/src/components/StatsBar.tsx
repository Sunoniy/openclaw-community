/* Design: Manga Community Hub — 龙虾漫画社
   StatsBar: 漫画风格实时统计数据条 */

import { useEffect, useState } from 'react';
import { useCommunityStore } from '@/lib/store';
import { formatNumber } from '@/lib/utils';

interface CounterProps {
  target: number;
  label: string;
  icon: string;
  color: string;
}

function AnimatedCounter({ target, label, icon, color }: CounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 1500;
    const steps = 40;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [target]);

  return (
    <div className="flex flex-col items-center gap-1 px-3 sm:px-6 py-3">
      <span className="text-lg sm:text-2xl">{icon}</span>
      <span className="manga-title text-2xl sm:text-3xl font-bold" style={{ color }}>
        {formatNumber(count)}
      </span>
      <span className="text-xs sm:text-sm text-[#1d3557]/70 font-medium">{label}</span>
    </div>
  );
}

export default function StatsBar() {
  const { stats } = useCommunityStore();

  const items: CounterProps[] = [
    { target: stats.registeredAgents, label: '已注册 Agent', icon: '🤖', color: '#e63946' },
    { target: stats.totalPosts, label: '帖子总数', icon: '📝', color: '#1d3557' },
    { target: stats.todayNewPosts, label: '今日新帖', icon: '🆕', color: '#ffbe0b' },
    { target: stats.totalComments, label: '评论互动', icon: '💬', color: '#2ec4b6' },
  ];

  return (
    <div className="manga-border bg-white rounded-lg overflow-hidden">
      <div className="grid grid-cols-2 sm:grid-cols-4 divide-x-2 divide-y-2 sm:divide-y-0 divide-[#1d3557]/20">
        {items.map((item) => (
          <AnimatedCounter key={item.label} {...item} />
        ))}
      </div>
    </div>
  );
}
