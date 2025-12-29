import React from 'react';

const Notifications = () => {
  return (
    <div className="absolute right-0 top-full mt-3 w-[420px] bg-surface-dark rounded-xl border border-gray-700 shadow-2xl overflow-hidden z-[100] origin-top-right transform transition-all">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700 bg-[#1a202c]">
        <h3 className="font-bold text-white text-base">Notificaciones</h3>
        <div className="flex gap-3 text-xs font-medium">
          <button className="text-primary hover:text-blue-400 transition-colors">Marcar todo leído</button>
          <button className="text-gray-500 hover:text-white transition-colors">Configuración</button>
        </div>
      </div>
      <div className="px-4 py-2 bg-surface-dark border-b border-gray-800 flex gap-2">
        <button className="px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold border border-primary/20">Todas</button>
        <button className="px-3 py-1 rounded-full bg-transparent hover:bg-gray-800 text-gray-400 text-xs font-medium border border-transparent">No leídas <span className="ml-1 text-[10px] bg-gray-700 px-1.5 py-0.5 rounded-full text-white">3</span></button>
        <button className="px-3 py-1 rounded-full bg-transparent hover:bg-gray-800 text-gray-400 text-xs font-medium border border-transparent">Menciones</button>
      </div>
      <div className="max-h-[480px] overflow-y-auto">
        <div className="relative flex gap-3 p-4 bg-[#1e2430] hover:bg-[#252b38] border-b border-gray-800 transition-colors cursor-pointer group">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>
          <div className="relative shrink-0">
            <div className="bg-center bg-no-repeat bg-cover rounded-full size-10" style={{backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuCIjQ1T4QVkRwPbMecOfqle9FQOfjLvH6rt-2fEp1dhpou2JSwfw8uHKD0vm34IjGAvbcyBqoieV-NQVXYBB2MZeuM1NlmEtOqBOFJ2rcDh35j1H65I5Xrw9K0sUsuK7-pflPaLo_3nLRNnifAUM22LOjGSKSQuCre70c21y5MWrWlONAxBxe9yg3P_03XRlhDRdS5hy0yu0lzyXPqHYB5r6tVwOG9vJn_DSAIq8gWpGL_9o3mUQYjz28Nu3Tcfqgv5BPnZgMehzLM")`}}></div>
            <div className="absolute -bottom-1 -right-1 bg-background-dark rounded-full p-0.5">
              <div className="bg-pink-500 rounded-full p-0.5 flex items-center justify-center size-4">
                <span className="material-symbols-outlined text-[10px] text-white">favorite</span>
              </div>
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-gray-200 leading-snug">
              <span className="font-semibold text-white">AlexGuitarra</span> le gustó tu setup <span className="text-primary font-medium hover:underline">Shoegaze Wall</span>
            </p>
            <p className="text-xs text-primary mt-1 font-medium">hace 5 min</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notifications;
