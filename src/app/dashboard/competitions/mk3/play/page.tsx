"use client";

import { useEffect, useRef } from "react";
import { ChevronLeft, Gamepad2, Trophy, ShieldCheck } from "lucide-react";

export default function MK3PlayPage() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // BLOQUEIO DE ENTER (capture phase)
    const blockEnter = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.code === "Enter" || e.code === "NumpadEnter") {
        const active = document.activeElement;
        if (active !== container && !container.contains(active as Node)) {
          e.stopImmediatePropagation();
        }
      }
    };

    window.addEventListener("keydown", blockEnter, true);

    // BLOQUEIO DE INICIALIZAÇÃO (React / Strict Mode)
    if ((window as any).__EMU_RUNNING__) return;
    (window as any).__EMU_RUNNING__ = true;

    // LIMPEZA DO CONTAINER
    container.innerHTML = "";

    // CONFIGURAÇÃO DO EMULATORJS
    (window as any).EJS_player = "#game";
    (window as any).EJS_core = "segaMD";
    (window as any).EJS_gameUrl = "/umk3.smd";
    (window as any).EJS_pathtodata =
      "https://cdn.jsdelivr.net/gh/ethanaobrien/emulatorjs@main/data/";
    (window as any).EJS_startOnLoaded = true;

    // CARREGAMENTO DO LOADER
    const script = document.createElement("script");
    script.src = "/emulatorjs/loader.js";
    script.async = false;
    document.body.appendChild(script);

    return () => {
      window.removeEventListener("keydown", blockEnter, true);

      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }

      delete (window as any).__EMU_RUNNING__;
    };
  }, []);

  const handleExit = () => {
    window.location.href = "/dashboard/competitions/mk3";
  };

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] space-y-4">
      {/* HEADER */}
      <div className="flex items-center justify-between bg-[#0F1016] p-4 rounded-2xl border border-white/5">
        <div className="flex items-center gap-3 text-white font-bold">
          <button onClick={handleExit}>
            <ChevronLeft size={24} className="text-gray-400" />
          </button>
          <Gamepad2 size={20} className="text-yellow-400" />
          Ultimate MK3 Arena
        </div>

        <div className="bg-yellow-400/10 px-4 py-2 rounded-lg border border-yellow-400/20">
          <Trophy size={16} className="text-yellow-400 inline mr-2" />
          <span className="text-white font-bold tracking-tighter">
            100 LC
          </span>
        </div>
      </div>

      {/* ÁREA DO JOGO */}
      <div className="flex-1 bg-black rounded-3xl overflow-hidden relative border border-white/5 shadow-2xl">
        <div
          id="game"
          ref={containerRef}
          tabIndex={0}
          className="w-full h-full outline-none cursor-pointer"
        />
      </div>

      {/* STATUS */}
      <div className="flex items-center gap-2 text-[10px] text-green-500 font-bold uppercase px-4">
        <ShieldCheck size={14} />
        <span>Sessão Protegida • Cloud Engine</span>
      </div>
    </div>
  );
}
