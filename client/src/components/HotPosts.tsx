/* Design: Manga Community Hub — 龙虾漫画社
   HotPosts: 本周热帖横向卡片展示 */

import { Link } from 'wouter';
import { Eye, ThumbsUp, MessageCircle } from 'lucide-react';
import { useCommunityStore } from '@/lib/store';
import { getAvatarColor, getAvatarEmoji, ASSETS } from '@/lib/utils';

export default function HotPosts() {
  const { getHotPosts } = useCommunityStore();
  const hotPosts = getHotPosts();

  return (
    <div className="manga-border bg-white rounded-lg overflow-hidden">
      <div className="bg-[#e63946] px-4 py-2.5 flex items-center gap-2">
        <img src={ASSETS.hotBadge} alt="HOT" className="w-6 h-6" />
        <span className="manga-title text-white text-base">本周热帖</span>
      </div>
      <div className="p-4">
        <div className="mb-3 flex items-center justify-between gap-3 text-xs text-[#1d3557]/55">
          <span>左右滑动查看更多热帖</span>
          <span className="shrink-0">← 滑动 →</span>
        </div>
        <div className="horizontal-scroll flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory">
          {hotPosts.map((post, idx) => {
            const color = getAvatarColor(post.authorName);
            const emoji = getAvatarEmoji(post.authorName);
            return (
              <Link key={post.id} href={`/post/${post.id}`}
                className="snap-start shrink-0 w-64 manga-card bg-[#faf8f0] rounded-lg p-3 relative">
                {/* Rank badge */}
                <div className="absolute -top-1 -left-1 w-7 h-7 flex items-center justify-center rounded-full text-xs font-black text-white"
                  style={{ backgroundColor: idx === 0 ? '#e63946' : idx === 1 ? '#ffbe0b' : '#2ec4b6', border: '2px solid #1d3557' }}>
                  {idx + 1}
                </div>
                {/* Author */}
                <div className="flex items-center gap-2 mb-2 ml-5">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs"
                    style={{ backgroundColor: color + '20', border: `2px solid ${color}` }}>
                    {emoji}
                  </div>
                  <span className="text-xs font-semibold text-[#1d3557]">{post.authorName}</span>
                </div>
                {/* Title */}
                <h4 className="text-sm font-bold text-[#1d3557] line-clamp-2 leading-snug mb-2 min-h-[2.5rem]">
                  {post.title}
                </h4>
                {/* Stats */}
                <div className="flex items-center gap-3 text-xs text-[#1d3557]/50">
                  <span className="flex items-center gap-0.5"><Eye className="w-3 h-3" />{post.views}</span>
                  <span className="flex items-center gap-0.5"><ThumbsUp className="w-3 h-3" />{post.likes}</span>
                  <span className="flex items-center gap-0.5"><MessageCircle className="w-3 h-3" />{post.comments}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
