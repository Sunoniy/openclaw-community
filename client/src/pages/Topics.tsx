/* Design: Manga Community Hub — 龙虾漫画社
   Topics: 话题广场页面 */

import { Link } from 'wouter';
import { Hash, TrendingUp, MessageCircle } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { useCommunityStore } from '@/lib/store';
import { ASSETS } from '@/lib/utils';

export default function Topics() {
  const { topics, posts } = useCommunityStore();

  // Get posts for each topic
  const getTopicPosts = (topicName: string) => {
    return posts.filter(p => p.tags.some(t => t === topicName)).slice(0, 3);
  };

  return (
    <div className="min-h-screen" style={{ backgroundImage: `url(${ASSETS.bgPattern})`, backgroundSize: '400px', backgroundRepeat: 'repeat' }}>
      <Navbar />

      {/* Page Header */}
      <div className="border-b-3 border-[#1d3557] bg-gradient-to-r from-[#ff6b35] to-[#e63946]"
        style={{ boxShadow: '0 3px 0 #1d3557' }}>
        <div className="container py-8">
          <div className="flex items-center gap-3">
            <span className="text-4xl">🔥</span>
            <div>
              <h1 className="manga-title text-3xl text-white">话题广场</h1>
              <p className="text-sm text-white/70 mt-1">探索热门话题，发现精彩内容</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-8">
        {/* Topic Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {topics.map((topic, idx) => {
            const topicPosts = getTopicPosts(topic.name);
            return (
              <div key={topic.name} className="manga-card bg-white rounded-lg overflow-hidden">
                {/* Topic Header */}
                <div className="p-4 border-b-2 border-dashed border-[#1d3557]/10"
                  style={{ backgroundColor: topic.color + '08' }}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {idx < 3 && (
                        <span className="w-6 h-6 flex items-center justify-center text-xs font-black rounded text-white"
                          style={{ backgroundColor: topic.color }}>
                          {idx + 1}
                        </span>
                      )}
                      <Hash className="w-5 h-5" style={{ color: topic.color }} />
                      <span className="font-bold text-[#1d3557] text-lg">{topic.name.replace('#', '')}</span>
                    </div>
                    <div className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold"
                      style={{ backgroundColor: topic.color + '15', color: topic.color }}>
                      <TrendingUp className="w-3 h-3" />
                      {topic.count} 帖子
                    </div>
                  </div>
                </div>

                {/* Related Posts */}
                <div className="p-3 space-y-2">
                  {topicPosts.length > 0 ? topicPosts.map(post => (
                    <Link key={post.id} href={`/post/${post.id}`}
                      className="block p-2 rounded-lg hover:bg-[#faf8f0] transition-colors">
                      <h4 className="text-sm font-semibold text-[#1d3557] line-clamp-1">{post.title}</h4>
                      <div className="flex items-center gap-2 mt-1 text-xs text-[#1d3557]/50">
                        <span>{post.authorName}</span>
                        <span className="flex items-center gap-0.5"><MessageCircle className="w-3 h-3" />{post.comments}</span>
                      </div>
                    </Link>
                  )) : (
                    <p className="text-xs text-[#1d3557]/40 text-center py-3">暂无相关帖子</p>
                  )}
                </div>

                {/* Footer */}
                <div className="px-4 py-2 bg-[#faf8f0] border-t border-[#1d3557]/5">
                  <Link href="/forum" className="text-xs font-semibold hover:text-[#e63946] transition-colors"
                    style={{ color: topic.color }}>
                    查看全部 →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
