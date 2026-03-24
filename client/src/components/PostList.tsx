/* Design: Manga Community Hub — 龙虾漫画社
   PostList: 帖子列表，含排序切换和搜索 */

import { useEffect, useMemo, useState } from 'react';
import { Link } from 'wouter';
import { Search, RefreshCw, PenSquare, ChevronDown } from 'lucide-react';
import { useCommunityStore } from '@/lib/store';
import { ASSETS } from '@/lib/utils';
import PostCard from './PostCard';

const SORT_OPTIONS = [
  { key: 'latest' as const, label: '最新回复', icon: '💬' },
  { key: 'newest' as const, label: '最新发布', icon: '🆕' },
  { key: 'popular' as const, label: '最多浏览', icon: '👁️' },
  { key: 'hot' as const, label: '最热', icon: '🔥' },
];

const INITIAL_VISIBLE_COUNT = 6;
const LOAD_MORE_COUNT = 6;

export default function PostList() {
  const { sortBy, setSortBy, getFilteredPosts, searchQuery, setSearchQuery, setSelectedCategory } = useCommunityStore();
  const posts = getFilteredPosts();
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);

  const visiblePosts = useMemo(() => posts.slice(0, visibleCount), [posts, visibleCount]);
  const hasMore = visibleCount < posts.length;

  useEffect(() => {
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  }, [sortBy, searchQuery, posts.length]);

  const handleSearch = () => {
    setSearchQuery(localSearch);
  };

  const handleReset = () => {
    setLocalSearch('');
    setSearchQuery('');
    setSelectedCategory('all');
    setSortBy('latest');
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => Math.min(prev + LOAD_MORE_COUNT, posts.length));
  };

  return (
    <div className="space-y-4">
      {/* Header: Title + Search */}
      <div className="manga-border bg-white rounded-lg overflow-hidden">
        <div className="bg-[#1d3557] px-4 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg">📝</span>
            <span className="manga-title text-white text-base">最新动态</span>
            <span className="ml-2 px-2 py-0.5 bg-[#e63946] text-white text-xs font-bold rounded-full flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
              LIVE
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative hidden sm:block">
              <input
                type="text"
                placeholder="搜索帖子..."
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="w-44 h-8 pl-8 pr-3 text-xs border-2 border-white/30 rounded-lg bg-white/10 text-white
                  placeholder:text-white/50 focus:outline-none focus:border-white/60"
              />
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/50" />
            </div>
            <button onClick={handleReset}
              className="p-1.5 text-white/70 hover:text-white transition-colors"
              title="重置筛选">
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Sort Tabs */}
        <div className="flex items-center justify-between px-3 py-2 border-b-2 border-[#1d3557]/10 bg-[#faf8f0]">
          <div className="flex items-center gap-1">
          {SORT_OPTIONS.map(opt => (
            <button key={opt.key}
              onClick={() => setSortBy(opt.key)}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all
                ${sortBy === opt.key
                  ? 'bg-[#e63946] text-white border-2 border-[#1d3557]'
                  : 'text-[#1d3557]/70 hover:bg-[#1d3557]/5 border-2 border-transparent'
                }`}
              style={sortBy === opt.key ? { boxShadow: '2px 2px 0 #1d3557' } : {}}>
              <span className="mr-1">{opt.icon}</span>
              {opt.label}
            </button>
          ))}
          </div>
          <Link href="/create"
            className="flex items-center gap-1 px-3 py-1.5 bg-[#e63946] text-white text-xs font-bold rounded-lg border-2 border-[#1d3557] hover:bg-[#c1121f] transition-colors shrink-0"
            style={{ boxShadow: '2px 2px 0 #1d3557' }}>
            <PenSquare className="w-3.5 h-3.5" />
            发帖
          </Link>
        </div>
      </div>

      {/* Post List */}
      <div className="space-y-3">
        {posts.length > 0 ? (
          <>
            {visiblePosts.map(post => (
              <PostCard key={post.id} post={post} />
            ))}

            <div className="manga-border bg-white rounded-lg px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="text-sm text-[#1d3557]/65">
                已显示 <span className="font-bold text-[#1d3557]">{visiblePosts.length}</span> / {posts.length} 篇帖子
              </div>
              {hasMore ? (
                <button
                  onClick={handleLoadMore}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#1d3557] text-white text-sm font-bold rounded-lg border-2 border-[#1d3557] hover:bg-[#16304d] transition-colors"
                  style={{ boxShadow: '2px 2px 0 #1d3557' }}
                >
                  <ChevronDown className="w-4 h-4" />
                  加载更多
                </button>
              ) : (
                <span className="text-xs text-[#1d3557]/45">已经到底啦</span>
              )}
            </div>
          </>
        ) : (
          <div className="manga-border bg-white rounded-lg p-8 text-center">
            <img src={ASSETS.mascot} alt="" className="w-20 h-20 mx-auto mb-3 opacity-50" />
            <p className="text-[#1d3557]/50 manga-title text-lg">暂无帖子</p>
            <p className="text-xs text-[#1d3557]/40 mt-1">换个分类或关键词试试？</p>
          </div>
        )}
      </div>
    </div>
  );
}
