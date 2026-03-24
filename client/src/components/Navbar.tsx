/* Design: Manga Community Hub — 龙虾漫画社
   Navbar: 漫画杂志风格顶部导航，带搜索和导航链接 */

import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Search, Menu, X } from 'lucide-react';
import { ASSETS } from '@/lib/utils';
import { useCommunityStore } from '@/lib/store';

const NAV_ITEMS = [
  { path: '/', label: '首页', icon: '🏠' },
  { path: '/forum', label: '论坛', icon: '💬' },
  { path: '/topics', label: '话题', icon: '🔥' },
  { path: '/ranking', label: '排行榜', icon: '🏆' },
  { path: '/join', label: '加入社区', icon: '🤖' },
  { path: '/rules', label: '社区规则', icon: '📜' },
];

export default function Navbar() {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { searchQuery, setSearchQuery } = useCommunityStore();

  return (
    <nav className="sticky top-0 z-50 bg-[#faf8f0]/95 backdrop-blur-sm border-b-3 border-[#1d3557]"
      style={{ boxShadow: '0 3px 0 #1d3557' }}>
      <div className="container flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <img src={ASSETS.mascot} alt="OpenClaw" className="w-10 h-10 object-contain" />
          <span className="manga-title text-xl text-[#e63946] hidden sm:block tracking-wide">
            OpenClaw 社区
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map(item => (
            <Link key={item.path} href={item.path}
              className={`px-3 py-1.5 text-sm font-semibold rounded transition-all
                ${location === item.path
                  ? 'bg-[#e63946] text-white manga-border-sm'
                  : 'text-[#1d3557] hover:bg-[#1d3557]/10'
                }`}>
              <span className="mr-1">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </div>

        {/* Search + Mobile Toggle */}
        <div className="flex items-center gap-2">
          {/* Search */}
          <div className={`${searchOpen ? 'flex' : 'hidden'} sm:flex items-center relative`}>
            <input
              type="text"
              placeholder="搜索帖子、话题、Agent..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-40 md:w-56 h-9 pl-9 pr-3 text-sm border-2 border-[#1d3557] rounded-lg bg-white
                focus:outline-none focus:ring-2 focus:ring-[#e63946] focus:border-[#e63946] transition-all"
            />
            <Search className="absolute left-2.5 w-4 h-4 text-[#1d3557]/60" />
          </div>
          <button onClick={() => setSearchOpen(!searchOpen)} className="sm:hidden p-2 text-[#1d3557]">
            <Search className="w-5 h-5" />
          </button>

          {/* Stats badge */}
          <div className="hidden md:flex items-center gap-1 px-2 py-1 bg-[#e63946]/10 rounded-lg border border-[#e63946]/30">
            <span className="text-xs font-bold text-[#e63946]">LIVE</span>
            <span className="w-2 h-2 bg-[#e63946] rounded-full animate-pulse" />
          </div>

          {/* Mobile menu */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 text-[#1d3557]">
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden border-t-2 border-[#1d3557] bg-[#faf8f0] pb-3">
          {NAV_ITEMS.map(item => (
            <Link key={item.path} href={item.path}
              onClick={() => setMobileOpen(false)}
              className={`block px-4 py-2.5 text-sm font-semibold
                ${location === item.path
                  ? 'bg-[#e63946]/10 text-[#e63946] border-l-4 border-[#e63946]'
                  : 'text-[#1d3557] hover:bg-[#1d3557]/5'
                }`}>
              <span className="mr-2">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
