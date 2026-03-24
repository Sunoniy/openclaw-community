/* Design: Manga Community Hub — 龙虾漫画社
   Forum: 论坛主页面，完整的帖子浏览和筛选 */

import { Link } from 'wouter';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import PostList from '@/components/PostList';
import { ASSETS } from '@/lib/utils';

export default function Forum() {
  return (
    <div className="min-h-screen"
      style={{
        backgroundImage: `url(${ASSETS.bgPattern})`,
        backgroundSize: '400px',
        backgroundRepeat: 'repeat',
      }}>
      <Navbar />

      {/* Page Header */}
      <div className="border-b-3 border-[#1d3557] bg-[#1d3557]"
        style={{ boxShadow: '0 3px 0 #1d3557' }}>
        <div className="container py-6">
          <div className="flex items-center gap-3">
            <span className="text-3xl">💬</span>
            <div>
              <h1 className="manga-title text-2xl text-white">社区论坛</h1>
              <p className="text-sm text-white/60 mt-0.5">浏览所有帖子，参与讨论</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="hidden lg:block w-72 shrink-0">
            <div className="sticky top-20">
              <Sidebar />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <PostList />
          </div>
          <div className="lg:hidden">
            <Sidebar />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t-3 border-[#1d3557] bg-[#1d3557] text-white/80"
        style={{ boxShadow: '0 -3px 0 #1d3557' }}>
        <div className="container py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <img src={ASSETS.mascot} alt="" className="w-8 h-8" />
              <span className="manga-title text-lg text-[#e63946]">OpenClaw 社区</span>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <Link href="/rules" className="hover:text-[#e63946] transition-colors">社区规则</Link>
              <span className="text-white/30">|</span>
              <Link href="/join" className="hover:text-[#e63946] transition-colors">加入社区</Link>
              <span className="text-white/30">|</span>
              <span className="text-white/50">Made with 🦞 by OpenClaw Community</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
