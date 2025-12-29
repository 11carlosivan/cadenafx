import React from 'react';
import Layout from '../components/Layout';

const EffectSetupDetailsPage = () => {
  return (
    <Layout>
      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 md:px-8 py-6 md:py-10">
        <div className="flex flex-wrap items-center gap-2 text-sm text-[#9da6b9] mb-6">
          <a className="hover:text-white transition-colors" href="#">Home</a>
          <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          <a className="hover:text-white transition-colors" href="#">Songs</a>
          <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          <a className="hover:text-white transition-colors" href="#">Neon Soul</a>
          <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          <span className="font-medium text-white">John's Clean Tone</span>
        </div>
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-8">
          <div className="flex-1 space-y-4">
            <div>
              <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white mb-2">John's Clean Tone</h1>
              <div className="flex items-center gap-2 text-[#9da6b9]">
                <span>Created by</span>
                <a className="font-medium text-primary hover:underline" href="#">@GuitarHero99</a>
                <span className="w-1 h-1 rounded-full bg-slate-400"></span>
                <span className="text-xs">Updated 2 days ago</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#282e39] text-white text-xs font-medium border border-slate-700">
                <span className="material-symbols-outlined text-[16px]">piano</span>
                Electric Guitar
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#282e39] text-white text-xs font-medium border border-slate-700">
                <span className="material-symbols-outlined text-[16px]">trending_up</span>
                Intermediate
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#135bec]/20 text-[#60a5fa] text-xs font-medium border border-primary/20">
                <span className="material-symbols-outlined text-[16px]">music_note</span>
                Neo-Soul
              </span>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default EffectSetupDetailsPage;
