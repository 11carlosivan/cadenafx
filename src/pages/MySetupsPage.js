import React from 'react';
import Layout from '../components/Layout';

const MySetupsPage = () => {
  return (
    <Layout>
      <main className="flex-1 flex flex-col items-center w-full px-4 md:px-10 py-8">
        <div className="w-full max-w-6xl flex flex-col gap-8">
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-2">
              <h1 className="text-white text-3xl md:text-4xl font-black tracking-tight">Mis Setups</h1>
              <p className="text-[#9da6b9] text-base font-normal max-w-xl">
                Gestiona, edita y comparte tus configuraciones de sonido. Aquí vive tu tono.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <div className="flex min-w-[120px] flex-col gap-1 rounded-lg border border-border-dark bg-card-dark p-3 items-start">
                <p className="text-white text-2xl font-bold leading-tight">12</p>
                <div className="flex items-center gap-1 text-[#9da6b9]">
                  <span className="material-symbols-outlined !text-[16px]">library_music</span>
                  <span className="text-xs font-medium uppercase tracking-wider">Total</span>
                </div>
              </div>
              <div className="flex min-w-[120px] flex-col gap-1 rounded-lg border border-border-dark bg-card-dark p-3 items-start">
                <p className="text-primary text-2xl font-bold leading-tight">5</p>
                <div className="flex items-center gap-1 text-[#9da6b9]">
                  <span className="material-symbols-outlined !text-[16px]">public</span>
                  <span className="text-xs font-medium uppercase tracking-wider">Públicos</span>
                </div>
              </div>
              <div className="flex min-w-[120px] flex-col gap-1 rounded-lg border border-border-dark bg-card-dark p-3 items-start">
                <p className="text-white text-2xl font-bold leading-tight">7</p>
                <div className="flex items-center gap-1 text-[#9da6b9]">
                  <span className="material-symbols-outlined !text-[16px]">lock</span>
                  <span className="text-xs font-medium uppercase tracking-wider">Privados</span>
                </div>
              </div>
            </div>
          </header>
        </div>
      </main>
    </Layout>
  );
};

export default MySetupsPage;
