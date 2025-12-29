import React from 'react';
import Layout from '../components/Layout';

const UserProfilePage = () => {
  return (
    <Layout>
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="w-full lg:w-80 flex-shrink-0 space-y-6">
            <div className="bg-card-dark rounded-xl p-6 border border-border-dark shadow-sm">
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-4">
                  <div className="bg-center bg-no-repeat bg-cover rounded-full size-32 shadow-lg ring-4 ring-background-dark" style={{backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuBOl3wyLoNRybWifZ4nL6a8JTCb70UMynCdUBVnvb3TQRraCD_-_dVOYQlH3uxGMllZsptL6gTQFH3eKccwB1SotbCxggiJc0qm2one0QdzTQkrkqCmS8CVhTdZmCU7CcxD6UMJCYfcwUaFO7RH4NdH5JaOfZHsshJeyrX8rQAqQpWBM8d3vmxUSDPYpX0nUBZUsA86yoYKOIP83e_dYsIiww7CVi6fz7zCZGtlGwuhXaIfXfDcqzPXkvZWXu55r2y1Qi1eFWvmhCo")`}}></div>
                  <div className="absolute bottom-1 right-1 bg-primary text-white rounded-full p-1.5 border-4 border-card-dark flex items-center justify-center">
                    <span className="material-symbols-outlined text-[16px]">edit</span>
                  </div>
                </div>
                <h1 className="text-2xl font-bold text-white mb-1">Alex 'The Fuzz' Miller</h1>
                <p className="text-sm font-medium text-primary mb-3">Guitarist • Shoegaze Enthusiast</p>
                <p className="text-slate-400 text-sm leading-relaxed mb-5">
                  Chasing the perfect Gilmour tone. Obsessed with modulation, vintage fuzz, and endless reverb trails. 🎸 🎛️
                </p>
                <div className="flex gap-2 w-full">
                  <button className="flex-1 h-9 items-center justify-center rounded-lg border border-slate-600 bg-transparent hover:bg-slate-800 text-slate-200 text-sm font-semibold transition-colors">
                    Edit Profile
                  </button>
                  <button className="size-9 flex items-center justify-center rounded-lg border border-slate-600 bg-transparent hover:bg-slate-800 text-slate-200 transition-colors">
                    <span className="material-symbols-outlined text-[20px]">share</span>
                  </button>
                </div>
              </div>
            </div>
          </aside>
          <div className="flex-1 flex flex-col min-w-0">
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default UserProfilePage;
