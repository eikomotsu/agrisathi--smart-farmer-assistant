import React, { useState } from 'react';
import { MessageSquare, ThumbsUp, Share2, Plus, Sparkles, User, CheckCircle2, Send, Image as ImageIcon, MapPin, Tag } from 'lucide-react';
import { ForumPost, Language } from '../types';
import { translations } from '../services/i18n';
import { usePersistentState } from '../hooks/usePersistentState';

interface CommunityForumProps {
  lang: Language;
  onShowToast: (msg: string) => void;
}

const DEFAULT_POSTS: ForumPost[] = [
  {
    id: 'post-1',
    author: 'Ramesh Patil',
    role: 'Progressive Farmer',
    location: 'Nagpur, Maharashtra',
    title: 'How I increased Sharbati Wheat yield by 25% using split Urea application',
    content: 'Instead of dumping urea all at once, I applied 33% at sowing with DAP, 33% at CRI 21 days, and 33% at tillering with light irrigation. Lodging stopped completely and grain luster improved significantly!',
    cropTag: 'Wheat',
    likes: 42,
    userLiked: false,
    time: '2 hours ago',
    image: '🌾',
    isVerifiedAnswer: true,
    comments: [
      { id: 'c1', author: 'Dr. S. K. Sharma', role: 'KVK Scientist', content: 'Excellent practice Ramesh ji! ICAR research confirms split nitrogen enhances protein content by 1.8%.', timestamp: '1 hour ago', isExpert: true },
      { id: 'c2', author: 'Baldev Singh', role: 'Farmer', content: 'Did you also mix zinc sulphate in the basal dose?', timestamp: '30 mins ago' },
    ],
  },
  {
    id: 'post-2',
    author: 'Venkat Rao',
    role: 'Cotton Grower',
    location: 'Warangal, Telangana',
    title: 'Warning: Early Whitefly sightings in North Sector Cotton fields',
    content: 'Noticed yellow sticky traps catching 20+ whiteflies per trap yesterday. Started 5% Neem Seed Kernel Extract (NSKE) spray immediately to prevent Leaf Curl virus spread.',
    cropTag: 'Cotton',
    likes: 29,
    userLiked: true,
    time: '5 hours ago',
    image: '🌿',
    comments: [
      { id: 'c3', author: 'AgriSathi AI Bot', role: 'Automated Agronomy Alert', content: 'High humidity forecasted in Warangal for next 48h. Continue sticky trap monitoring and maintain field border sanitation.', timestamp: '4 hours ago', isExpert: true },
    ],
  },
  {
    id: 'post-3',
    author: 'Harpreet Kaur',
    role: 'Organic Farmer',
    location: 'Ludhiana, Punjab',
    title: 'Success with Jeevamrutha preparation for vegetable polyhouse',
    content: 'Prepared fresh Jeevamrutha with indigenous cow dung, urine, jaggery and gram flour. Applied through drip after 48h fermentation. Earthworm activity doubled in 3 weeks!',
    cropTag: 'Vegetables',
    likes: 56,
    userLiked: false,
    time: 'Yesterday',
    image: '🥬',
    isVerifiedAnswer: true,
    comments: [],
  },
];

export const CommunityForum: React.FC<CommunityForumProps> = ({ lang, onShowToast }) => {
  const t = translations[lang] || translations.en;
  const [posts, setPosts] = usePersistentState<ForumPost[]>('agrisathi_forum_posts', DEFAULT_POSTS);
  const [isCreatingPost, setIsCreatingPost] = useState(false);
  const [filterCrop, setFilterCrop] = useState<string>('All');
  const [activeCommentPostId, setActiveCommentPostId] = useState<string | null>(null);
  const [newCommentText, setNewCommentText] = useState('');

  const [newPost, setNewPost] = useState({
    title: '',
    content: '',
    cropTag: 'Wheat',
    author: 'Yashwanth Navari',
    location: 'Nagpur, Maharashtra',
  });

  const handleLike = (postId: string) => {
    setPosts(prev =>
      prev.map(p => {
        if (p.id === postId) {
          const userLiked = !p.userLiked;
          return {
            ...p,
            userLiked,
            likes: userLiked ? p.likes + 1 : p.likes - 1,
          };
        }
        return p;
      })
    );
  };

  const handleAddPost = () => {
    if (!newPost.title.trim() || !newPost.content.trim()) return;

    const created: ForumPost = {
      id: `post-${Date.now()}`,
      author: newPost.author,
      role: 'Farmer Member',
      location: newPost.location,
      title: newPost.title,
      content: newPost.content,
      cropTag: newPost.cropTag,
      likes: 1,
      userLiked: true,
      time: 'Just now',
      image: newPost.cropTag === 'Wheat' ? '🌾' : newPost.cropTag === 'Cotton' ? '🎋' : '🌱',
      comments: [],
    };

    setPosts([created, ...posts]);
    setIsCreatingPost(false);
    setNewPost({ title: '', content: '', cropTag: 'Wheat', author: 'Yashwanth Navari', location: 'Nagpur, Maharashtra' });
    onShowToast(lang === 'hi' ? 'आपका प्रश्न चौपाल में पोस्ट हो गया!' : 'Post published to Kisan Chopal!');
  };

  const handleAddComment = (postId: string) => {
    if (!newCommentText.trim()) return;

    setPosts(prev =>
      prev.map(p => {
        if (p.id === postId) {
          return {
            ...p,
            comments: [
              ...p.comments,
              {
                id: `c-${Date.now()}`,
                author: 'Yashwanth Navari',
                role: 'Farmer',
                content: newCommentText,
                timestamp: 'Just now',
              },
            ],
          };
        }
        return p;
      })
    );

    setNewCommentText('');
    onShowToast('Comment added.');
  };

  const filteredPosts = posts.filter(p => filterCrop === 'All' || p.cropTag === filterCrop);

  return (
    <div className="space-y-8 pb-32 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-black uppercase tracking-widest text-agri-600 bg-agri-100 px-3 py-1 rounded-full">
              Kisan Chopal Community
            </span>
          </div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Farmer Knowledge Hub</h2>
          <p className="text-slate-500 font-medium text-sm">
            Exchange field wisdom, pest alerts, and verified agronomic techniques with fellow farmers.
          </p>
        </div>
        <button
          onClick={() => setIsCreatingPost(true)}
          className="flex items-center gap-2 bg-agri-950 hover:bg-agri-800 text-white px-7 py-3.5 rounded-[24px] font-black text-xs uppercase tracking-widest shadow-xl shadow-agri-900/10 active:scale-95 transition-all"
        >
          <Plus size={18} /> Ask or Share in Chopal
        </button>
      </div>

      {/* Crop Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {['All', 'Wheat', 'Cotton', 'Rice', 'Soybean', 'Vegetables'].map(crop => (
          <button
            key={crop}
            onClick={() => setFilterCrop(crop)}
            className={`px-5 py-2.5 rounded-2xl text-xs font-black uppercase tracking-wider whitespace-nowrap transition-all ${
              filterCrop === crop
                ? 'bg-agri-600 text-white shadow-lg shadow-agri-600/30'
                : 'bg-white text-slate-500 border border-slate-200 hover:border-agri-400'
            }`}
          >
            {crop}
          </button>
        ))}
      </div>

      {/* Posts Stream */}
      <div className="space-y-6">
        {filteredPosts.map(post => (
          <div
            key={post.id}
            className="bg-white rounded-[40px] border border-slate-100 p-8 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all group space-y-6"
          >
            {/* Author Info */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-agri-50 rounded-2xl flex items-center justify-center text-3xl shadow-inner group-hover:scale-105 transition-transform">
                  {post.image || '🌾'}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-base font-black text-slate-800 leading-none">{post.author}</h4>
                    {post.isVerifiedAnswer && (
                      <span className="flex items-center gap-1 text-[9px] font-black text-agri-600 bg-agri-50 px-2 py-0.5 rounded-md">
                        <CheckCircle2 size={12} /> Scientist Verified
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 font-semibold mt-1 flex items-center gap-1.5">
                    <MapPin size={12} className="text-agri-500" /> {post.location} • {post.time}
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-agri-700 bg-agri-50 px-3 py-1 rounded-xl">
                {post.cropTag}
              </span>
            </div>

            {/* Post Content */}
            <div className="space-y-2">
              <h3 className="text-xl font-black text-slate-900 tracking-tight leading-snug">{post.title}</h3>
              <p className="text-sm text-slate-600 font-medium leading-relaxed">{post.content}</p>
            </div>

            {/* Action Bar */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => handleLike(post.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl font-black transition-all ${
                    post.userLiked ? 'bg-agri-50 text-agri-600 scale-105' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  <ThumbsUp size={16} fill={post.userLiked ? 'currentColor' : 'none'} />
                  <span>{post.likes} Helpful</span>
                </button>
                <button
                  onClick={() => setActiveCommentPostId(activeCommentPostId === post.id ? null : post.id)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl font-black bg-slate-50 text-slate-500 hover:bg-slate-100 transition-all"
                >
                  <MessageSquare size={16} />
                  <span>{post.comments.length} Comments</span>
                </button>
              </div>
              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({ title: post.title, text: post.content, url: window.location.href });
                  } else {
                    navigator.clipboard.writeText(post.title + ' - ' + post.content);
                    onShowToast('Post copied to clipboard!');
                  }
                }}
                className="p-2.5 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-50 transition-all"
              >
                <Share2 size={18} />
              </button>
            </div>

            {/* Comments Area */}
            {activeCommentPostId === post.id && (
              <div className="pt-4 border-t border-slate-100 space-y-4 animate-fade-in-up">
                {post.comments.map(c => (
                  <div key={c.id} className={`p-4 rounded-2xl ${c.isExpert ? 'bg-agri-50/70 border border-agri-100' : 'bg-slate-50'}`}>
                    <div className="flex justify-between items-center mb-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black text-slate-800">{c.author}</span>
                        <span className="text-[9px] font-bold text-slate-400 uppercase">({c.role})</span>
                      </div>
                      <span className="text-[9px] text-slate-400">{c.timestamp}</span>
                    </div>
                    <p className="text-xs text-slate-600 font-medium mt-1">{c.content}</p>
                  </div>
                ))}

                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Write your farmer perspective or reply..."
                    value={newCommentText}
                    onChange={e => setNewCommentText(e.target.value)}
                    onKeyPress={e => e.key === 'Enter' && handleAddComment(post.id)}
                    className="flex-1 bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-2xl text-xs font-bold focus:bg-white focus:border-agri-500 outline-none"
                  />
                  <button
                    onClick={() => handleAddComment(post.id)}
                    className="bg-agri-950 text-white px-5 py-2.5 rounded-2xl text-xs font-black uppercase hover:bg-agri-800 transition-all"
                  >
                    Reply
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* New Post Modal */}
      {isCreatingPost && (
        <div className="fixed inset-0 z-[220] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="fixed inset-0 bg-agri-950/75 backdrop-blur-md" onClick={() => setIsCreatingPost(false)} />
          <div className="relative bg-white w-full max-w-lg rounded-[40px] shadow-2xl p-8 z-10 animate-fade-in-up border border-slate-100 space-y-5">
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">Share in Kisan Chopal</h3>
            <div className="space-y-3">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Crop Category</label>
                <select
                  value={newPost.cropTag}
                  onChange={e => setNewPost({ ...newPost, cropTag: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-bold text-xs outline-none focus:border-agri-500"
                >
                  <option value="Wheat">Wheat (गेहूं)</option>
                  <option value="Cotton">Cotton (कपास)</option>
                  <option value="Rice">Rice (धान)</option>
                  <option value="Soybean">Soybean (सोयाबीन)</option>
                  <option value="Vegetables">Vegetables (सब्जियां)</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Topic Headline</label>
                <input
                  type="text"
                  placeholder="e.g. Best time to spray for Yellow Rust in MP?"
                  value={newPost.title}
                  onChange={e => setNewPost({ ...newPost, title: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-bold text-xs outline-none focus:border-agri-500"
                />
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Details & Field Experience</label>
                <textarea
                  rows={4}
                  placeholder="Describe soil type, symptoms observed, dosage applied, or advice needed..."
                  value={newPost.content}
                  onChange={e => setNewPost({ ...newPost, content: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-bold text-xs outline-none focus:border-agri-500"
                />
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setIsCreatingPost(false)}
                className="w-1/3 bg-slate-100 text-slate-600 py-3.5 rounded-2xl font-black text-xs uppercase"
              >
                Cancel
              </button>
              <button
                onClick={handleAddPost}
                className="w-2/3 bg-agri-950 hover:bg-agri-800 text-white py-3.5 rounded-2xl font-black text-xs uppercase shadow-lg shadow-agri-900/10"
              >
                Publish Question
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
