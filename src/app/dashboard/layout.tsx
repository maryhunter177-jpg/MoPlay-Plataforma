import Link from "next/link"; 
import { 
  Home, Trophy, Users, Target, BarChart3, Wallet, User, Settings, 
  Search, Bell, MessageCircle 
} from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[#05050A]">
      
      {/* --- SIDEBAR (MENU LATERAL) --- */}
      <aside className="hidden lg:flex w-64 flex-col border-r border-white/5 bg-[#05050A] fixed h-full z-20">
        
        {/* Logo */}
        <div className="p-6 flex items-center gap-2">
          <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center rotate-45 shadow-[0_0_15px_rgba(147,51,234,0.5)]">
             <div className="w-4 h-4 bg-white -rotate-45" />
          </div>
          <span className="text-white font-bold tracking-widest text-sm">MOPLAY</span>
        </div>

        {/* Links de Navegação */}
        <nav className="flex-1 px-4 space-y-2 mt-4">
          <NavItem href="/dashboard" icon={<Home size={20} />} label="Home" />
          
          {/* LINK CORRIGIDO AQUI: Aponta para a pasta competitions que você criou */}
          <NavItem href="/dashboard/competitions" icon={<Trophy size={20} />} label="Competitions" />
          
          <NavItem href="#" icon={<Users size={20} />} label="Groups" />
          <NavItem href="#" icon={<Target size={20} />} label="Human Missions" />
          <NavItem href="#" icon={<BarChart3 size={20} />} label="Ranking" />
          
          <NavItem href="/dashboard/wallet" icon={<Wallet size={20} />} label="Wallet" />
          <NavItem href="/dashboard/profile" icon={<User size={20} />} label="Profile" />
          
          <NavItem href="#" icon={<Settings size={20} />} label="Settings" />
        </nav>

        {/* Rodapé do Menu */}
        <div className="p-6 border-t border-white/5">
          <div className="bg-gradient-to-r from-moplay-gold to-yellow-600 p-4 rounded-xl text-center cursor-pointer hover:scale-105 transition-transform">
            <p className="text-black font-bold text-xs uppercase">Premium Access</p>
            <p className="text-black/70 text-[10px]">Unlock exclusive tournaments</p>
          </div>
        </div>
      </aside>

      {/* --- ÁREA PRINCIPAL --- */}
      <div className="flex-1 lg:ml-64 flex flex-col">
        
        {/* Header (Topo) */}
        <header className="h-20 border-b border-white/5 bg-[#05050A]/80 backdrop-blur-md sticky top-0 z-10 px-8 flex items-center justify-between">
          <div className="relative w-96 hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input 
              type="text" 
              placeholder="Search players, games..." 
              className="w-full bg-[#0F1016] border border-white/5 rounded-full py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-moplay-gold/50 transition-colors"
            />
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center gap-2 bg-[#0F1016] border border-moplay-gold/20 px-4 py-2 rounded-full">
              <div className="w-2 h-2 rounded-full bg-moplay-gold animate-pulse" />
              <span className="text-moplay-gold font-bold text-sm">15,400 LC</span>
            </div>
            <div className="flex items-center gap-4 text-gray-400">
              <button className="hover:text-white transition-colors"><Bell size={20} /></button>
              <button className="hover:text-white transition-colors"><MessageCircle size={20} /></button>
            </div>
            
            <Link href="/dashboard/profile">
              <div className="w-10 h-10 rounded-full bg-gray-700 border-2 border-white/10 overflow-hidden cursor-pointer hover:border-moplay-gold transition-colors">
                <img src="https://github.com/maryhunter177-jpg.png" alt="User" className="w-full h-full object-cover" />
              </div>
            </Link>
          </div>
        </header>

        {/* Conteúdo Dinâmico */}
        <main className="flex-1 p-8 overflow-y-auto">
          {children}
        </main>

      </div>
    </div>
  );
}

function NavItem({ icon, label, href }: { icon: any, label: string, href: string }) {
  return (
    <Link 
      href={href} 
      className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer text-gray-400 hover:bg-white/5 hover:text-white hover:pl-6 transition-all duration-300 active:scale-95 focus:text-moplay-gold focus:bg-white/5"
    >
      {icon}
      <span className="text-sm font-medium">{label}</span>
    </Link>
  );
}