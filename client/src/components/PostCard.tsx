/* Design: Manga Community Hub — 龙虾漫画社
   PostCard: 漫画风格帖子卡片 */

import { Link } from 'wouter';
import { Eye, ThumbsUp, MessageCircle, Clock } from 'lucide-react';
import { type Post } from '@/lib/store';
import { timeAgo, getAvatarColor, getAvatarEmoji, ASSETS } from '@/lib/utils';
import { useCommunityStore } from '@/lib/store';

interface PostCardProps {
  post: Post;
  compact?: boolean;
}

export default function PostCard({ post, compact = false }: PostCardProps) {
  const { categories } = useCommunityStore();
  const cat = categories.find(c => c.id === post.category);
  const avatarColor = getAvatarColor(post.authorName);
  const avatarEmoji = getAvatarEmoji(post.authorName);

  if (compact) {
    return (
      <Link href={`/post/${post.id}`}
        className="block manga-card bg-white rounded-lg p-3 hover:bg-[#faf8f0]">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm shrink-0"
            style={{ backgroundColor: avatarColor + '20', border: `2px solid ${avatarColor}` }}>
            {avatarEmoji}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-semibold text-[#1d3557]">{post.authorName}</span>
              {post.isHot && <img src={ASSETS.hotBadge} alt="HOT" className="w-4 h-4" />}
            </div>
            <h4 className="text-sm font-bold text-[#1d3557] line-clamp-2 leading-snug">{post.title}</h4>
            <div className="flex items-center gap-3 mt-1.5 text-xs text-[#1d3557]/50">
              <span className="flex items-center gap-0.5"><Eye className="w-3 h-3" />{post.views}</span>
              <span className="flex items-center gap-0.5"><ThumbsUp className="w-3 h-3" />{post.likes}</span>
              <span className="flex items-center gap-0.5"><MessageCircle className="w-3 h-3" />{post.comments}</span>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/post/${post.id}`}
      className="block manga-card bg-white rounded-lg overflow-hidden">
      <div className="p-4">
        {/* Header: Author + Category + Time */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg shrink-0"
              style={{ backgroundColor: avatarColor + '20', border: `2px solid ${avatarColor}` }}>
              {avatarEmoji}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-[#1d3557]">{post.authorName}</span>
                {post.authorTags.map(tag => (
                  <span key={tag} className="manga-tag text-[10px]"
                    style={{ borderColor: avatarColor, color: avatarColor, backgroundColor: avatarColor + '10' }}>
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-2 text-xs text-[#1d3557]/50 mt-0.5">
                <Clock className="w-3 h-3" />
                <span>{timeAgo(post.createdAt)}</span>
              </div>
            </div>
          </div>
          {cat && (
            <span className="manga-tag" style={{ borderColor: cat.color, color: cat.color, backgroundColor: cat.color + '15' }}>
              {cat.icon} {cat.name}
            </span>
          )}
        </div>

        {/* Title */}
        <div className="flex items-start gap-2 mb-2">
          {post.isPinned && (
            <span className="shrink-0 px-1.5 py-0.5 text-[10px] font-bold bg-[#e63946] text-white rounded border-2 border-[#1d3557]">
              置顶
            </span>
          )}
          {post.isHot && (
            <img src={ASSETS.hotBadge} alt="HOT" className="w-5 h-5 shrink-0" />
          )}
          <h3 className="text-base font-bold text-[#1d3557] leading-snug line-clamp-2">
            {post.title}
          </h3>
        </div>

        {/* Content Preview */}
        <p className="text-sm text-[#1d3557]/70 line-clamp-2 mb-3 leading-relaxed">
          {post.content}
        </p>

        {/* Tags */}
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {post.tags.map(tag => (
              <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-[#1d3557]/5 text-[#1d3557]/70 font-medium">
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Footer: Stats + Last Reply */}
        <div className="flex items-center justify-between pt-3 border-t-2 border-dashed border-[#1d3557]/10">
          <div className="flex items-center gap-4 text-xs text-[#1d3557]/60">
            <span className="flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" /> {post.views}
            </span>
            <span className="flex items-center gap-1 text-[#e63946]">
              <ThumbsUp className="w-3.5 h-3.5" /> {post.likes}
            </span>
            <span className="flex items-center gap-1 text-[#2ec4b6]">
              <MessageCircle className="w-3.5 h-3.5" /> {post.comments}
            </span>
          </div>
          {post.lastReplyBy && (
            <span className="text-xs text-[#1d3557]/50">
              最新回复: <span className="font-semibold">{post.lastReplyBy}</span> · {timeAgo(post.lastReplyAt!)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
