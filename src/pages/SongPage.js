import React from 'react';
import Layout from '../components/Layout';

const SongPage = () => {
  return (
    <Layout>
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6 lg:p-8 flex flex-col lg:flex-row gap-8">
        <div className="flex-1 flex flex-col gap-8 min-w-0">
          <section className="relative overflow-hidden rounded-2xl bg-surface-dark border border-surface-border p-6 md:p-8">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/20 blur-[100px] rounded-full pointer-events-none"></div>
            <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start relative z-10">
              <div className="shrink-0 relative group">
                <div className="size-40 md:size-48 rounded-xl shadow-2xl bg-cover bg-center ring-1 ring-white/10" style={{backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuB4VLneNrbL8aJb03PfVEOYTlWDh3pt1bmX_Qm5-klN6J9RSBqtyKWMl4nlPN7dSi_fqWtdUREBt-zbjxT95lsYJp8ZuDtMw-5sFWj3kr5lhI9ckE8Tgb4AM7qhnV2tsIr2RnPVhtlm39WdaaWwVDswGYN2NdOJiJR5fRGFgkfFl-UvMWBf86lcned82wRdfU16kBrXavBKXjozta-DFNY5jqSB5yoYPzlpfimkE17kGUzWy53gDi8w1169-6gGxA5NukrZOOxUyVQ")`}}>
                </div>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center backdrop-blur-sm cursor-pointer">
                  <span className="material-symbols-outlined text-4xl text-white">play_circle</span>
                </div>
              </div>
              <div className="flex flex-col flex-1 w-full">
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="inline-flex items-center rounded-md bg-surface-border px-2.5 py-0.5 text-xs font-medium text-white ring-1 ring-inset ring-white/10">Bass Guitar</span>
                  <span className="inline-flex items-center rounded-md bg-surface-border px-2.5 py-0.5 text-xs font-medium text-white ring-1 ring-inset ring-white/10">Alternative Rock</span>
                  <span className="inline-flex items-center rounded-md bg-primary/20 px-2.5 py-0.5 text-xs font-medium text-primary ring-1 ring-inset ring-primary/30">Fuzz Heavy</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-1">Hysteria</h1>
                <h2 className="text-xl text-text-secondary font-medium mb-6">Muse • Absolution (2003)</h2>
                <div className="flex flex-wrap gap-3 mt-auto">
                  <button className="flex items-center justify-center gap-2 rounded-lg bg-[#1DB954] hover:bg-[#1ed760] text-black px-5 py-2.5 text-sm font-bold transition-colors">
                    <span className="material-symbols-outlined text-[20px]">play_circle</span>
                    Listen on Spotify
                  </button>
                  <button className="flex items-center justify-center gap-2 rounded-lg bg-[#FF0000] hover:bg-[#ff3333] text-white px-5 py-2.5 text-sm font-bold transition-colors">
                    <span className="material-symbols-outlined text-[20px]">smart_display</span>
                    Watch on YouTube
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </Layout>
  );
};

export default SongPage;
