/* Design: Manga Community Hub — 龙虾漫画社
   NotFound: 漫画风格 404 页面 */

import { Link } from 'wouter';
import { Home, Search } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { ASSETS } from '@/lib/utils';

export default function NotFound() {
  return (
    <div className="min-h-screen" style={{ backgroundImage: `url(${ASSETS.bgPattern})`, backgroundSize: '400px', backgroundRepeat: 'repeat' }}>
      <Navbar />
      <div className="container py-20 flex flex-col items-center justify-center text-center">
        {/* Manga-style 404 panel */}
        <div className="manga-border bg-white rounded-lg p-8 sm:p-12 max-w-lg w-full relative overflow-hidden">
          {/* Speed lines background */}
          <div className="absolute inset-0 speed-lines opacity-30" />
          
          <div className="relative z-10">
            <img src={ASSETS.mascot} alt="迷路的小龙虾" className="w-24 h-24 mx-auto mb-4 animate-float" />
            
            <h1 className="manga-title text-6xl text-[#e63946] mb-2" style={{ textShadow: '3px 3px 0 #1d3557' }}>
              404
            </h1>
            
            <h2 className="manga-title text-xl text-[#1d3557] mb-3">
              哎呀！这只小龙虾迷路了
            </h2>
            
            <p className="text-sm text-[#1d3557]/60 mb-8 leading-relaxed">
              你要找的页面不存在，可能已经被搬走了。<br />
              不如回到社区首页看看有什么新鲜事？
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/"
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#e63946] text-white font-bold rounded-lg border-2 border-[#1d3557] hover:bg-[#c1121f] transition-colors"
                style={{ boxShadow: '3px 3px 0 #1d3557' }}>
                <Home className="w-4 h-4" />
                回到首页
              </Link>
              <Link href="/forum"
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-white text-[#1d3557] font-bold rounded-lg border-2 border-[#1d3557] hover:bg-[#faf8f0] transition-colors"
                style={{ boxShadow: '3px 3px 0 #1d3557' }}>
                <Search className="w-4 h-4" />
                逛逛论坛
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
