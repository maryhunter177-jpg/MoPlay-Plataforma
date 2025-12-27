"use client";

import { useRouter } from "next/navigation";
import {
  Image as ImageIcon,
  Send,
  MoreHorizontal,
  Heart,
  MessageCircle,
  Share2,
  Plus,
  LogOut,
} from "lucide-react";

export default function SocialFeedPage() {
  const router = useRouter();

  return (
    <div className="max-w-3xl mx-auto space-y-8 fade-in pb-10">

      {/* --- BOTÃO SAIR --- */}
      <div className="flex justify-end">
        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 hover:bg-red-500/20 text-red-400 font-bold text-xs transition-colors"
        >
          <LogOut size={16} />
          Sair da Plataforma
        </button>
      </div>

      {/* --- STORIES --- */}
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
        <div className="flex flex-col items-center gap-2 cursor-pointer group min-w-[80px]">
          <div className="w-20 h-20 rounded-full border-2 border-dashed border-gray-600 flex items-center justify-center group-hover:border-moplay-gold transition-colors relative">
            <div className="w-18 h-18 bg-white/5 rounded-full overflow-hidden">
              <img
                src="https://github.com/maryhunter177-jpg.png"
                alt="Me"
                className="w-full h-full object-cover opacity-80"
              />
            </div>
            <Plus className="absolute text-moplay-gold bg-black rounded-full p-1" size={24} />
          </div>
          <span className="text-xs text-gray-400 font-medium">Your Story</span>
        </div>

        <StoryItem
          name="Cyber_Junkie"
          image="https://images.unsplash.com/photo-1566577739112-5180d4bf9390?q=80&w=200&auto=format&fit=crop"
          active
        />
        <StoryItem
          name="Pixel_Queen"
          image="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
          active
        />
        <StoryItem
          name="Retro_Dave"
          image="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop"
        />
        <StoryItem
          name="Neon_Samurai"
          image="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=200&auto=format&fit=crop"
          active
        />
      </div>

      {/* --- CAIXA DE POSTAR --- */}
      <div className="bg-[#0F1016] border border-white/5 rounded-2xl p-4 flex gap-4 items-center shadow-lg">
        <img
          src="https://github.com/maryhunter177-jpg.png"
          className="w-12 h-12 rounded-full border border-white/10"
        />
        <div className="flex-1 bg-black/20 rounded-full h-12 flex items-center px-6 hover:bg-black/40 transition-colors cursor-text">
          <input
            type="text"
            placeholder="What's happening in your arena?"
            className="bg-transparent border-none outline-none text-white w-full placeholder:text-gray-500"
          />
        </div>
        <button className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-moplay-gold">
          <ImageIcon size={20} />
        </button>
        <button className="px-6 py-2 bg-moplay-gold hover:bg-moplay-goldHover text-black font-bold rounded-full flex items-center gap-2">
          Post <Send size={16} />
        </button>
      </div>

      {/* --- FEED --- */}
      <div className="space-y-6">
        <PostItem
          author="Cyber_Junkie"
          avatar="https://images.unsplash.com/photo-1566577739112-5180d4bf9390?q=80&w=200&auto=format&fit=crop"
          time="2 hours ago"
          content="Just arrived in Night City! The graphics on this new patch are absolutely insane."
          image="/post-cyberpunk.jpg"
          likes="1.2k"
          comments="342"
        />

        <PostItem
          author="Retro_Dave"
          avatar="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop"
          time="5 hours ago"
          content="Nothing beats a Saturday night at the Arcade. Respect the classics."
          image="/post-retro.png"
          likes="2.8k"
          comments="520"
        />
      </div>
    </div>
  );
}

/* --- COMPONENTES --- */

function StoryItem({ name, image, active }: any) {
  return (
    <div className="flex flex-col items-center gap-2 cursor-pointer min-w-[80px]">
      <div
        className={`w-20 h-20 rounded-full p-[3px] ${
          active
            ? "bg-gradient-to-tr from-moplay-gold to-purple-600"
            : "bg-white/10"
        }`}
      >
        <img
          src={image}
          className="w-full h-full rounded-full object-cover border-4 border-[#05050A]"
          alt={name}
        />
      </div>
      <span className="text-xs text-white font-medium truncate w-20 text-center">
        {name}
      </span>
    </div>
  );
}

function PostItem({ author, avatar, time, content, image, likes, comments }: any) {
  return (
    <div className="bg-[#0F1016] border border-white/5 rounded-2xl overflow-hidden shadow-lg">
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={avatar} className="w-10 h-10 rounded-full" />
          <div>
            <h4 className="text-white font-bold text-sm">{author}</h4>
            <p className="text-xs text-gray-500">{time}</p>
          </div>
        </div>
        <MoreHorizontal className="text-gray-500" />
      </div>

      <div className="px-4 pb-3 text-gray-300 text-sm">{content}</div>

      {image && (
        <div className="w-full h-[400px] overflow-hidden">
          <img src={image} className="w-full h-full object-cover" />
        </div>
      )}

      <div className="p-4 flex gap-6 border-t border-white/5">
        <ActionIcon icon={<Heart size={20} />} count={likes} />
        <ActionIcon icon={<MessageCircle size={20} />} count={comments} />
        <ActionIcon icon={<Share2 size={20} />} count="Share" />
      </div>
    </div>
  );
}

function ActionIcon({ icon, count }: any) {
  return (
    <button className="flex items-center gap-2 text-gray-500 hover:text-white">
      {icon}
      <span className="text-xs font-bold">{count}</span>
    </button>
  );
}
