import React from 'react';
import Layout from '../components/Layout';

const LandingPage = () => {
  return (
    <Layout>
      <div className="layout-container flex h-full grow flex-col">
        <div className="w-full">
          <div className="relative flex min-h-[600px] flex-col gap-6 bg-cover bg-center bg-no-repeat items-center justify-center p-4 lg:p-10" style={{backgroundImage: `linear-gradient(rgba(17, 19, 24, 0.6) 0%, rgba(17, 19, 24, 0.95) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAAyM5Jo0Gj5CA8Y5WZky0Y1acCYdcpHIGybhC0EU32QayuatVFTsQQhou2SMzJU2j0z87tuXAT_z2EMWHDnfbCeydHXBsNnngHOohAh4pimBnMYCPhKqFAuFZ1hbgvZwEBo03Kd4u9vHaMdkGJstcgnrIVlDqiX4LoAa78dTBAqoVkBwUy64UJIfkTGU4IsTpYbEvEU-v8g4Nt4D42m4wqEml9w5ySxSgPKB5tFu8fsBvO09wgQVjukeKqB716JDWtnefMyUeglZU")`}}>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent opacity-30 animate-pulse-slow pointer-events-none"></div>
            <div className="flex flex-col gap-4 text-center max-w-4xl z-10">
              <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] md:text-7xl md:leading-[1.1] drop-shadow-2xl">
                Find the signal chain for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-primary">your favorite tracks.</span>
              </h1>
              <h2 className="text-gray-300 text-lg font-normal leading-normal md:text-xl max-w-2xl mx-auto">
                Crowdsourced effect setups for guitar, bass, and synth. Decode the sound of your heroes with interactive diagrams.
              </h2>
            </div>
            <div className="flex flex-col w-full max-w-[640px] mt-8 z-20 group">
              <div className="relative flex w-full flex-1 items-stretch rounded-xl h-14 md:h-16 shadow-[0_0_40px_rgba(0,0,0,0.5)] transition-shadow duration-300 group-focus-within:shadow-[0_0_50px_rgba(19,91,236,0.3)] ring-1 ring-border-dark group-focus-within:ring-2 group-focus-within:ring-primary">
                <div className="text-[#9da6b9] flex bg-[#1c1f27]/80 backdrop-blur-md items-center justify-center pl-6 rounded-l-xl">
                  <span className="material-symbols-outlined group-focus-within:text-primary transition-colors">search</span>
                </div>
                <input className="flex w-full min-w-0 flex-1 resize-none overflow-hidden text-white focus:outline-none bg-[#1c1f27]/80 backdrop-blur-md h-full placeholder:text-[#586173] px-4 text-base md:text-lg font-normal transition-all" placeholder="Try 'Tame Impala', 'Fuzz', or 'Slowdive'..." defaultValue="" />
                <div className="flex items-center justify-center rounded-r-xl bg-[#1c1f27]/80 backdrop-blur-md pr-2">
                  <button className="flex min-w-[100px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-6 md:h-12 bg-primary hover:bg-blue-600 text-white text-sm font-bold leading-normal tracking-[0.015em] transition-all transform active:scale-95 shadow-lg shadow-blue-900/50">
                    <span>Search</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default LandingPage;
