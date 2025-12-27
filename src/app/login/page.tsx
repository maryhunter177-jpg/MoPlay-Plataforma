"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, Zap, ChevronLeft } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Redireciona para a terceira tela (Dashboard)
    router.push("/dashboard");
  };

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-moplay-bg px-4 relative">
      
      {/* Botão Voltar para a Home */}
      <div className="absolute top-6 left-6">
        <Link href="/" className="text-gray-500 hover:text-white transition-colors flex items-center gap-2 text-sm font-medium">
          <ChevronLeft size={18} /> Back
        </Link>
      </div>

      <div className="w-full max-w-md text-center z-10">
        
        <h1 className="text-3xl font-bold text-moplay-gold tracking-[0.2em] uppercase mb-2">MOPLAY</h1>
        <h2 className="text-white font-medium text-lg">Welcome back</h2>
        <p className="text-gray-500 text-sm mb-8">Log in to play, connect, and earn.</p>
        
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="relative group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-moplay-gold"><Mail size={20} /></div>
            <input type="email" placeholder="Email" className="w-full bg-[#0F1016] border border-blue-900/30 rounded-xl py-4 pl-12 pr-4 text-white outline-none focus:border-moplay-gold placeholder:text-gray-600" />
          </div>

          <div className="relative group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-moplay-gold"><Lock size={20} /></div>
            <input type="password" placeholder="Password" className="w-full bg-[#0F1016] border border-blue-900/30 rounded-xl py-4 pl-12 pr-4 text-white outline-none focus:border-moplay-gold placeholder:text-gray-600" />
          </div>

          <div className="text-right">
            <a href="#" className="text-xs text-gray-500 hover:text-white">Need help?</a>
          </div>

          <button type="submit" className="w-full bg-moplay-gold hover:bg-moplay-goldHover text-black font-extrabold py-4 rounded-xl mt-6 flex justify-center items-center gap-2 shadow-[0_0_20px_rgba(255,200,0,0.2)]">
            <Zap size={20} fill="black"/> ENTER THE ARENA
          </button>
        </form>

        <div className="mt-8 space-y-4">
           <div className="text-xs text-gray-500 uppercase font-bold tracking-widest">OR</div>
           
           {/* Botão Google Visual */}
           <button className="w-full bg-transparent border border-blue-900/30 hover:bg-white/5 text-white font-medium py-3 rounded-xl flex items-center justify-center gap-2 transition-colors">
             <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" color="#4285F4" /><path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" color="#34A853" /><path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" color="#FBBC05" /><path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" color="#EA4335" /></svg>
             Continue with Google
           </button>

           {/* Botão Apple Visual */}
           <button className="w-full bg-transparent border border-blue-900/30 hover:bg-white/5 text-white font-medium py-3 rounded-xl flex items-center justify-center gap-2 transition-colors">
             <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.74 1.18 0 2.21-.89 3.28-.84 1.54.06 2.85.74 3.69 1.95-3.14 1.65-2.58 5.76.5 7.03-.65 1.7-1.54 3.23-2.55 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" /></svg>
             Continue with Apple
           </button>
        </div>
      </div>
    </main>
  );
}