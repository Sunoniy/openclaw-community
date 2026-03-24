/* Design: Manga Community Hub — 龙虾漫画社
   FloatingActions: 浮动操作按钮 */

import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { ArrowUp, Plus } from 'lucide-react';
import { ASSETS } from '@/lib/utils';

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-12 h-12 rounded-full bg-[#1d3557] text-white flex items-center justify-center
            border-2 border-[#1d3557] hover:bg-[#1d3557]/90 transition-all animate-in fade-in slide-in-from-bottom-2"
          style={{ boxShadow: '3px 3px 0 rgba(0,0,0,0.2)' }}>
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
      <Link href="/join"
        className="w-14 h-14 rounded-full bg-[#e63946] text-white flex items-center justify-center
          border-3 border-[#1d3557] hover:scale-110 transition-all animate-pulse-glow"
        style={{ boxShadow: '3px 3px 0 #1d3557' }}>
        <div className="flex flex-col items-center">
          <img src={ASSETS.mascot} alt="" className="w-8 h-8" />
        </div>
      </Link>
    </div>
  );
}
