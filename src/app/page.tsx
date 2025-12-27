import Link from "next/link";
import { Gamepad2, Trophy, Globe } from "lucide-react";

export default function LandingPage() {
  return (
    <main className="flex min-h-screen w-full flex-col bg-moplay-bg relative overflow-hidden">
      
      {/* Navbar */}
      <nav className="w-full p-6 flex items-center justify-between z-20">
        <div className="flex items-center gap-2">
           <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center rotate-45">
              <div className="w-4 h-4 bg-white -rotate-45" />
           </div>
           <span className="text-white font-bold tracking-widest text-sm">MOPLAY</span>
        </div>
        <button className="px-6 py-2 rounded-full border border-white/20 text-white text-sm hover:bg-white/10 transition-colors">
          Compartilhar protótipo
        </button>
      </nav>

      <div className="flex-1 flex flex-col lg:flex-row items-center justify-center px-8 lg:px-24 gap-12 z-10">
        
        {/* Texto Principal */}
        <div className="flex-1 space-y-8 max-w-2xl">
          <div className="space-y-2">
            <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight">
              WHERE SKILL <br />
              <span className="text-moplay-gold drop-shadow-[0_0_15px_rgba(255,200,0,0.5)]">MEETS REWARD</span>
            </h1>
            <p className="text-gray-400 text-lg lg:text-xl leading-relaxed max-w-lg mt-6">
              Compete in thrilling matches worldwide. Rise through the ranks, showcase your talent, and earn real rewards for your victories.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-8 pt-4">
            <button className="bg-moplay-gold hover:bg-moplay-goldHover text-black font-extrabold text-sm tracking-wider px-8 py-5 rounded-xl shadow-[0_0_30px_rgba(255,200,0,0.3)] hover:shadow-[0_0_50px_rgba(255,200,0,0.5)] transition-all uppercase">
              Join the <br/> Global Arena
            </button>
            
            <div className="space-y-1 mt-2">
              <p className="text-white font-bold text-sm tracking-widest uppercase">Compete. Win. Earn.</p>
              <p className="text-gray-500 text-xs">Challenge yourself – every victory counts.</p>
            </div>
          </div>

          <div className="pt-8 text-sm text-gray-500">
            Already have an account? 
            {/* AQUI ESTÁ O LINK QUE LEVA PARA A NOVA TELA DE LOGIN */}
            <Link href="/login" className="text-moplay-gold cursor-pointer hover:underline ml-1 font-bold">
              Log In
            </Link>
            <br />
            <span className="opacity-50 mt-2 block">Watch Live Matches</span>
          </div>
        </div>

        {/* Globo 3D Visual */}
        <div className="flex-1 relative flex items-center justify-center">
          <div className="w-[400px] h-[400px] rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/10 border border-white/10 backdrop-blur-sm relative flex items-center justify-center shadow-[0_0_100px_rgba(59,130,246,0.2)]">
            <Globe size={300} className="text-blue-400/30 animate-pulse" />
            
            <div className="absolute top-0 right-10 p-3 bg-black/50 rounded-full border border-white/10 text-moplay-gold"><Trophy size={20} /></div>
            <div className="absolute bottom-10 left-0 p-3 bg-black/50 rounded-full border border-white/10 text-purple-400"><Gamepad2 size={20} /></div>
            <div className="absolute top-1/2 -right-12 p-2 bg-black/80 rounded-lg border border-white/10 text-xs text-white font-mono">$ LC Token</div>
          </div>
        </div>
      </div>
    </main>
  );
}