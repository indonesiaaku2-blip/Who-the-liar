import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Bell,
  Bookmark,
  Check,
  Heart,
  Home,
  Mail,
  MessageCircle,
  MoreHorizontal,
  Plus,
  Repeat2,
  Search,
  Share,
  Users,
  X as CloseIcon,
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { CHARACTERS, X_POSTS_BY_BABAK } from '../data/story';
import { BabakNumber, XPost } from '../types';
import { soundEngine } from '../utils/sound';

type XNavTab = 'home' | 'search' | 'communities' | 'notifications' | 'messages';

function renderRichXText(text: string): React.ReactNode[] {
  const regex = /(@[A-Za-z0-9_]+|#[A-Za-z0-9_]+|(?:https?:\/\/)?[a-z0-9.-]+\.[a-z]{2,}(?:\/[^\s]*)?)/gi;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    parts.push(
      <span key={`${match.index}-${token}`} className="text-[#1D9BF0]">
        {token}
      </span>
    );
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

const VerifiedBadge: React.FC = () => (
  <svg
    className="w-[15px] h-[15px] text-[#1D9BF0] shrink-0"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-label="Terverifikasi"
  >
    <path d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91c-1.31.67-2.2 1.91-2.2 3.34s.89 2.67 2.2 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34zm-11.71 4.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77z" />
  </svg>
);

export const XApp: React.FC = () => {
  const {
    babak,
    likedPostIds,
    repostedPostIds,
    bookmarkedPostIds,
    userXPosts,
    toggleLikePost,
    toggleRepostPost,
    toggleBookmarkPost,
    createUserXPost,
  } = useGame();

  const [activeTab, setActiveTab] = useState<'foryou' | 'following'>('foryou');
  const [navTab, setNavTab] = useState<XNavTab>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [menuPostId, setMenuPostId] = useState<string | null>(null);
  const [copiedPostId, setCopiedPostId] = useState<string | null>(null);
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [composeDraft, setComposeDraft] = useState('');
  const [replyCounts, setReplyCounts] = useState<Record<string, number>>({});
  const [replyingToPostId, setReplyingToPostId] = useState<string | null>(null);

  const allPosts = useMemo(() => {
    const storyPosts: XPost[] = [];
    for (let b = babak; b >= 1; b--) {
      const posts = X_POSTS_BY_BABAK[b as BabakNumber] || [];
      storyPosts.push(...posts);
    }
    return [...userXPosts, ...storyPosts];
  }, [babak, userXPosts]);

  const homePosts = useMemo(() => {
    if (activeTab === 'following') {
      return allPosts.filter(
        (p) =>
          p.handle === '@suara_publik' ||
          p.handle === '@nugraha_sr' ||
          p.handle === '@kabar_kota' ||
          p.handle === '@warga_bersuara' ||
          p.handle === '@adrian_mhswr'
      );
    }
    return allPosts;
  }, [allPosts, activeTab]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return allPosts;
    return allPosts.filter(
      (p) =>
        p.content.toLowerCase().includes(q) ||
        p.authorName.toLowerCase().includes(q) ||
        p.handle.toLowerCase().includes(q)
    );
  }, [allPosts, searchQuery]);

  const communityPosts = useMemo(
    () =>
      allPosts.filter(
        (p) =>
          p.handle === '@warga_bersuara' ||
          p.handle === '@suara_publik' ||
          p.handle === '@raka_relawan' ||
          p.handle === '@anak_kota_id'
      ),
    [allPosts]
  );

  const handleSharePost = (post: XPost) => {
    soundEngine.unlock();
    soundEngine.playTap();
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(`${post.authorName} (${post.handle}): ${post.content}`).catch(() => {});
    }
    setCopiedPostId(post.id);
    window.setTimeout(() => {
      setCopiedPostId((prev) => (prev === post.id ? null : prev));
    }, 1600);
  };

  const handleOpenReply = (post: XPost) => {
    soundEngine.unlock();
    soundEngine.playTap();
    setReplyingToPostId(post.id);
    setComposeDraft(`${post.handle} `);
    setIsComposeOpen(true);
  };

  const handlePublishCompose = (e: React.FormEvent) => {
    e.preventDefault();
    if (!composeDraft.trim()) return;
    if (replyingToPostId) {
      setReplyCounts((prev) => ({
        ...prev,
        [replyingToPostId]: (prev[replyingToPostId] || 0) + 1,
      }));
    }
    createUserXPost(composeDraft);
    setComposeDraft('');
    setReplyingToPostId(null);
    setIsComposeOpen(false);
    setNavTab('home');
  };

  const renderPost = (post: XPost) => {
    const isLiked = !!likedPostIds[post.id];
    const isReposted = !!repostedPostIds[post.id];
    const isBookmarked = !!bookmarkedPostIds[post.id];
    const likeCount = post.likes + (isLiked ? 1 : 0);
    const repostCount = post.reposts + (isReposted ? 1 : 0);
    const replyCount = post.replies + (replyCounts[post.id] || 0);
    const isMenuOpen = menuPostId === post.id;
    const isCopied = copiedPostId === post.id;

    return (
      <article
        key={post.id}
        className="px-4 py-3 border-b border-[#2F3336] bg-[#000000] relative"
      >
        <div className="flex items-start gap-3">
          {post.avatarImg ? (
            <img
              src={post.avatarImg}
              alt={post.authorName}
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full object-cover shrink-0 bg-zinc-900"
            />
          ) : (
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-white text-[13px] font-bold shrink-0"
              style={{ backgroundColor: post.avatarColor }}
            >
              {post.avatarText}
            </div>
          )}

          <div className="flex-1 min-w-0">
            {/* Author Row */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1 min-w-0 text-[14.5px] leading-tight">
                <span className="font-bold text-[#E7E9EA] truncate">{post.authorName}</span>
                {post.verified && <VerifiedBadge />}
                <span className="text-[#71767B] text-[13.5px] truncate">{post.handle}</span>
                <span className="text-[#71767B] text-[13px] shrink-0" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#71767B] text-[13.5px] shrink-0 tabular-nums">
                  {post.timeAgo}
                </span>
              </div>

              <div className="relative shrink-0">
                <button
                  type="button"
                  aria-label="Opsi postingan"
                  onClick={() => {
                    soundEngine.unlock();
                    soundEngine.playTap();
                    setMenuPostId((prev) => (prev === post.id ? null : post.id));
                  }}
                  className="w-7 h-7 -mr-1.5 rounded-full flex items-center justify-center text-[#71767B] hover:text-[#1D9BF0] hover:bg-[#1D9BF0]/10 transition-colors cursor-pointer"
                >
                  <MoreHorizontal className="w-4 h-4" />
                </button>

                {isMenuOpen && (
                  <div className="absolute right-0 top-7 z-30 w-44 rounded-xl bg-[#000000] border border-[#2F3336] shadow-[0_8px_24px_rgba(255,255,255,0.08)] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => {
                        toggleBookmarkPost(post.id);
                        setMenuPostId(null);
                      }}
                      className="w-full px-3.5 py-2.5 text-left text-[13px] text-[#E7E9EA] hover:bg-white/5 flex items-center gap-2.5 cursor-pointer"
                    >
                      <Bookmark className="w-4 h-4 text-[#1D9BF0]" />
                      <span>{isBookmarked ? 'Hapus Markah' : 'Simpan Markah'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        handleSharePost(post);
                        setMenuPostId(null);
                      }}
                      className="w-full px-3.5 py-2.5 text-left text-[13px] text-[#E7E9EA] hover:bg-white/5 flex items-center gap-2.5 border-t border-[#2F3336] cursor-pointer"
                    >
                      <Share className="w-4 h-4 text-[#71767B]" />
                      <span>Salin Teks</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Post Body */}
            <p className="text-[14.5px] text-[#E7E9EA] leading-[1.45] mt-1 break-words">
              {renderRichXText(post.content)}
              {post.hashtag && (
                <>
                  {' '}
                  <span className="text-[#1D9BF0]">{post.hashtag}</span>
                </>
              )}
            </p>

            {/* Bottom 5-Item Interaction Bar */}
            <div className="flex items-center justify-between mt-3 pr-1 text-[#71767B]">
              <button
                type="button"
                onClick={() => handleOpenReply(post)}
                className="flex items-center gap-1.5 text-[12px] tabular-nums hover:text-[#1D9BF0] transition-colors cursor-pointer"
              >
                <MessageCircle className="w-[17px] h-[17px]" strokeWidth={1.75} />
                <span>{replyCount}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleRepostPost(post.id)}
                className={`flex items-center gap-1.5 text-[12px] tabular-nums transition-colors cursor-pointer ${
                  isReposted ? 'text-[#00BA7C]' : 'hover:text-[#00BA7C]'
                }`}
              >
                <Repeat2 className="w-[18px] h-[18px]" strokeWidth={1.75} />
                <span>{repostCount}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleLikePost(post.id)}
                className={`flex items-center gap-1.5 text-[12px] tabular-nums transition-colors cursor-pointer ${
                  isLiked ? 'text-[#F91880]' : 'hover:text-[#F91880]'
                }`}
              >
                <Heart
                  className={`w-[17px] h-[17px] ${isLiked ? 'fill-[#F91880]' : ''}`}
                  strokeWidth={1.75}
                />
                <span>{likeCount}</span>
              </button>

              <button
                type="button"
                aria-label="Markah"
                onClick={() => toggleBookmarkPost(post.id)}
                className={`flex items-center transition-colors cursor-pointer ${
                  isBookmarked ? 'text-[#1D9BF0]' : 'hover:text-[#1D9BF0]'
                }`}
              >
                <Bookmark
                  className={`w-[17px] h-[17px] ${isBookmarked ? 'fill-[#1D9BF0]' : ''}`}
                  strokeWidth={1.75}
                />
              </button>

              <button
                type="button"
                aria-label="Bagikan"
                onClick={() => handleSharePost(post)}
                className={`flex items-center gap-1 text-[11px] transition-colors cursor-pointer ${
                  isCopied ? 'text-[#1D9BF0]' : 'hover:text-[#1D9BF0]'
                }`}
              >
                {isCopied ? (
                  <Check className="w-[16px] h-[16px]" strokeWidth={2} />
                ) : (
                  <Share className="w-[16px] h-[16px]" strokeWidth={1.75} />
                )}
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  };

  const activeTrends =
    babak >= 3
      ? ['#BreakingNews', '#AksiDamaiWarga', 'Belakang Gedung Kementerian', 'Gerbang Selatan Taman Aspirasi']
      : babak === 2
      ? ['#BreakingNews', 'Taman Kota Timur', '#AksiDamaiWarga', 'Gedung Arsip']
      : ['#AksiDamaiWarga', '#KawalKebijakanPublik', 'Warga Bersuara', 'Suara Publik'];

  return (
    <div className="relative w-full h-full bg-[#000000] text-[#E7E9EA] flex flex-col pt-12 pb-0">
      {/* Top Header */}
      <div className="bg-[#000000]/92 backdrop-blur-xl border-b border-[#2F3336] shrink-0">
        <div className="w-full max-w-[680px] mx-auto">
          <div className="px-4 py-2 flex items-center justify-between">
            <img
              src={CHARACTERS.adrian.avatar}
              alt="Adrian Maheswara"
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded-full object-cover shrink-0 bg-zinc-900"
            />

            {navTab === 'search' ? (
              <div className="flex-1 mx-3 h-9 rounded-full bg-[#202327] px-3.5 flex items-center gap-2">
                <Search className="w-4 h-4 text-[#71767B] shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari di X"
                  className="w-full bg-transparent text-[14px] text-[#E7E9EA] placeholder:text-[#71767B] focus:outline-none select-text"
                />
              </div>
            ) : (
              <svg
                className="w-6 h-6 text-[#E7E9EA]"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-label="X"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            )}

            <div className="w-8 shrink-0" />
          </div>

          {/* Tabs only on Home Feed */}
          {navTab === 'home' && (
            <div className="grid grid-cols-2 text-[14px] font-semibold">
              <button
                type="button"
                onClick={() => {
                  soundEngine.unlock();
                  soundEngine.playTap();
                  setActiveTab('foryou');
                }}
                className="relative py-2.5 text-center hover:bg-white/[0.04] transition-colors cursor-pointer"
              >
                <span className={activeTab === 'foryou' ? 'text-[#E7E9EA]' : 'text-[#71767B]'}>
                  For you
                </span>
                {activeTab === 'foryou' && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-20 h-[3px] rounded-full bg-[#1D9BF0]" />
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.unlock();
                  soundEngine.playTap();
                  setActiveTab('following');
                }}
                className="relative py-2.5 text-center hover:bg-white/[0.04] transition-colors cursor-pointer"
              >
                <span className={activeTab === 'following' ? 'text-[#E7E9EA]' : 'text-[#71767B]'}>
                  Following
                </span>
                {activeTab === 'following' && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-20 h-[3px] rounded-full bg-[#1D9BF0]" />
                )}
              </button>
            </div>
          )}

          {navTab === 'communities' && (
            <div className="px-4 py-2.5 text-[15px] font-bold text-[#E7E9EA]">
              Jaringan Warga
            </div>
          )}

          {navTab === 'notifications' && (
            <div className="px-4 py-2.5 text-[15px] font-bold text-[#E7E9EA]">Notifikasi</div>
          )}

          {navTab === 'messages' && (
            <div className="px-4 py-2.5 text-[15px] font-bold text-[#E7E9EA]">Pesan Langsung</div>
          )}
        </div>
      </div>

      {/* Main Scrollable Content */}
      <div className="flex-1 overflow-y-auto ios-scroll bg-[#000000]">
        <div className="w-full max-w-[680px] mx-auto pb-16">
          {navTab === 'home' && homePosts.map(renderPost)}

          {navTab === 'search' && (
            <div>
              {!searchQuery.trim() && (
                <div className="border-b border-[#2F3336] px-4 py-3 space-y-2.5">
                  <p className="text-[13px] font-bold text-[#E7E9EA]">Sedang ramai dibahas</p>
                  <div className="space-y-2">
                    {activeTrends.map((topic, idx) => (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setSearchQuery(topic.replace('#', ''))}
                        className="w-full text-left py-1.5 hover:bg-white/[0.03] rounded-lg transition-colors cursor-pointer"
                      >
                        <p className="text-[11.5px] text-[#71767B]">{idx + 1} · Populer</p>
                        <p className="text-[14.5px] font-bold text-[#E7E9EA]">{topic}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {searchResults.length > 0 ? (
                searchResults.map(renderPost)
              ) : (
                <div className="px-6 py-12 text-center text-[14px] text-[#71767B]">
                  Tidak ada hasil untuk "{searchQuery}"
                </div>
              )}
            </div>
          )}

          {navTab === 'communities' && communityPosts.map(renderPost)}

          {navTab === 'notifications' && (
            <div className="divide-y divide-[#2F3336]">
              {allPosts
                .filter((p) => p.babak === babak || p.isBreaking)
                .map((p) => (
                  <button
                    key={`notif-${p.id}`}
                    type="button"
                    onClick={() => setNavTab('home')}
                    className="w-full text-left px-4 py-3.5 hover:bg-white/[0.03] flex items-start gap-3 cursor-pointer"
                  >
                    <Bell className="w-4 h-4 text-[#1D9BF0] mt-1 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-semibold text-[#E7E9EA]">
                        {p.authorName}{' '}
                        <span className="font-normal text-[#71767B]">{p.handle}</span>
                      </p>
                      <p className="text-[13.5px] text-[#71767B] line-clamp-2 mt-0.5">
                        {p.content}
                      </p>
                    </div>
                  </button>
                ))}
            </div>
          )}

          {navTab === 'messages' && (
            <div className="divide-y divide-[#2F3336]">
              <div className="px-4 py-3.5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#1E293B] text-white text-[13px] font-bold flex items-center justify-center shrink-0">
                  SP
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[14.5px] font-bold text-[#E7E9EA] truncate">
                      Suara Publik
                    </span>
                    <span className="text-[12.5px] text-[#71767B] shrink-0 tabular-nums">18m</span>
                  </div>
                  <p className="text-[13.5px] text-[#71767B] truncate">
                    Nanti kalau naskah pernyataan sikap udah final kabari redaksi ya Yan.
                  </p>
                </div>
              </div>
              <div className="px-4 py-3.5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#1D9BF0] text-white text-[13px] font-bold flex items-center justify-center shrink-0">
                  WB
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[14.5px] font-bold text-[#E7E9EA] truncate">
                      Warga Bersuara
                    </span>
                    <span className="text-[12.5px] text-[#71767B] shrink-0 tabular-nums">1h</span>
                  </div>
                  <p className="text-[13.5px] text-[#71767B] truncate">
                    Utas terkait investigasi kebijakan publik sedang antre tayang.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Floating Blue + Compose Button */}
      <button
        type="button"
        aria-label="Buat postingan"
        onClick={() => {
          soundEngine.unlock();
          soundEngine.playTap();
          setReplyingToPostId(null);
          setComposeDraft('');
          setIsComposeOpen(true);
        }}
        className="absolute right-4 bottom-[92px] z-20 w-[52px] h-[52px] rounded-full bg-[#1D9BF0] hover:bg-[#1A8CD8] active:scale-95 text-white shadow-[0_6px_20px_rgba(29,155,240,0.4)] flex items-center justify-center transition-all cursor-pointer"
      >
        <Plus className="w-6 h-6" strokeWidth={2.4} />
      </button>

      {/* Bottom 5-Icon X Navigation Bar */}
      <nav
        aria-label="Navigasi X"
        className="shrink-0 bg-[#000000]/96 backdrop-blur-xl border-t border-[#2F3336] pb-6"
      >
        <div className="w-full max-w-[680px] mx-auto h-12 px-4 grid grid-cols-5 items-center">
          {[
            { id: 'home' as const, icon: Home, label: 'Beranda' },
            { id: 'search' as const, icon: Search, label: 'Cari' },
            { id: 'communities' as const, icon: Users, label: 'Komunitas' },
            { id: 'notifications' as const, icon: Bell, label: 'Notifikasi' },
            { id: 'messages' as const, icon: Mail, label: 'Pesan' },
          ].map((item) => {
            const Icon = item.icon;
            const active = navTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-label={item.label}
                onClick={() => {
                  soundEngine.unlock();
                  soundEngine.playTap();
                  setNavTab(item.id);
                }}
                className="h-full flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
              >
                <Icon
                  className={`w-[22px] h-[22px] transition-colors ${
                    active ? 'text-[#E7E9EA]' : 'text-[#71767B]'
                  } ${active && item.id === 'home' ? 'fill-[#E7E9EA]' : ''}`}
                  strokeWidth={active ? 2.2 : 1.75}
                />
              </button>
            );
          })}
        </div>
      </nav>

      {/* Compose Post Sheet */}
      <AnimatePresence>
        {isComposeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-40 flex flex-col pt-12 bg-[#000000]"
          >
            <form
              onSubmit={handlePublishCompose}
              className="w-full max-w-[680px] mx-auto flex-1 flex flex-col bg-[#000000]"
            >
              <div className="px-4 py-2.5 flex items-center justify-between border-b border-[#2F3336]">
                <button
                  type="button"
                  onClick={() => {
                    setIsComposeOpen(false);
                    setReplyingToPostId(null);
                  }}
                  className="text-[15px] text-[#E7E9EA] hover:opacity-75 flex items-center gap-1 cursor-pointer"
                >
                  <CloseIcon className="w-5 h-5" />
                </button>
                <button
                  type="submit"
                  disabled={composeDraft.trim().length === 0}
                  className={`px-4 py-1.5 rounded-full text-[14px] font-bold transition-colors ${
                    composeDraft.trim().length > 0
                      ? 'bg-[#1D9BF0] text-white cursor-pointer'
                      : 'bg-[#1D9BF0]/40 text-white/50 cursor-default'
                  }`}
                >
                  Posting
                </button>
              </div>

              <div className="p-4 flex items-start gap-3 flex-1">
                <img
                  src={CHARACTERS.adrian.avatar}
                  alt="Adrian Maheswara"
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover shrink-0 bg-zinc-900"
                />
                <textarea
                  autoFocus
                  value={composeDraft}
                  onChange={(e) => setComposeDraft(e.target.value)}
                  placeholder="Apa yang sedang terjadi?"
                  rows={5}
                  className="flex-1 bg-transparent text-[16px] text-[#E7E9EA] placeholder:text-[#71767B] focus:outline-none resize-none select-text"
                />
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
