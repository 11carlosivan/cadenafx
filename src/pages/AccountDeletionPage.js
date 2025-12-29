import React from 'react';
import Layout from '../components/Layout';

const AccountDeletionPage = () => {
  return (
    <Layout>
      <div className="fixed inset-0 z-40 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
        <div className="relative w-full max-w-[560px] flex flex-col bg-background-dark border border-border-dark rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
          <div className="h-1.5 w-full bg-primary shadow-[0_0_15px_rgba(236,19,19,0.5)]"></div>
          <div className="p-6 sm:p-8 flex flex-col gap-6">
            <div className="flex items-start gap-5">
              <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary border border-primary/20 shadow-inner">
                <span className="material-symbols-outlined text-[28px]">warning</span>
              </div>
              <div className="flex flex-col gap-2">
                <h2 className="text-2xl font-bold tracking-tight text-white">Confirmar Eliminación de Cuenta</h2>
                <p className="text-text-muted text-sm leading-relaxed">
                  Estás a punto de eliminar permanentemente tu cuenta de <span className="font-medium text-white">ToneShare</span>.
                  Perderás el acceso a todas tus configuraciones de pedales guardadas, comparaciones de amplificadores y tu historial de contribuciones a la comunidad.
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-5 mt-2 bg-[#1a0c0c] p-5 rounded-lg border border-white/5">
              <label className="flex flex-col gap-2">
                <span className="text-white text-sm font-semibold">Contraseña actual</span>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted">
                    <span className="material-symbols-outlined text-[20px]">lock</span>
                  </span>
                  <input autoComplete="off" className="form-input flex w-full rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-dark bg-[#271c1c] focus:border-primary h-12 placeholder:text-[#6e5a5a] pl-11 pr-4 text-base font-normal transition-all" placeholder="Ingresa tu contraseña para confirmar" type="password" />
                </div>
              </label>
              <label className="flex gap-3 items-start cursor-pointer group select-none">
                <div className="relative flex items-center pt-0.5">
                  <input className="h-5 w-5 rounded border-border-dark border-2 bg-[#271c1c] text-primary checked:bg-primary checked:border-primary focus:ring-offset-background-dark focus:ring-primary focus:ring-2 transition-all cursor-pointer" type="checkbox" />
                </div>
                <div className="flex flex-col">
                  <span className="text-white text-sm font-medium group-hover:text-primary transition-colors">Entiendo que esta acción es irreversible.</span>
                  <span className="text-xs text-text-muted mt-0.5">No podremos recuperar tus datos una vez eliminados.</span>
                </div>
              </label>
            </div>
            <div className="flex flex-col-reverse sm:flex-row items-center justify-end gap-3 mt-2">
              <button className="w-full sm:w-auto flex items-center justify-center rounded-lg h-11 px-6 border border-border-dark text-white bg-transparent hover:bg-white/5 active:bg-white/10 text-sm font-semibold transition-colors focus:ring-2 focus:ring-white/20 focus:outline-none">
                Cancelar
              </button>
              <button className="w-full sm:w-auto flex items-center justify-center rounded-lg h-11 px-6 bg-primary hover:bg-red-600 active:bg-red-700 text-white text-sm font-bold tracking-wide shadow-lg shadow-primary/20 transition-all focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background-dark focus:outline-none group">
                <span className="material-symbols-outlined text-[20px] mr-2 group-hover:animate-pulse">delete</span>
                Eliminar Cuenta
              </button>
            </div>
          </div>
        </div>
        <div className="absolute bottom-6 text-center w-full pointer-events-none">
          <p className="text-xs text-white/30 font-medium">
            ¿Necesitas ayuda? <a className="text-white/50 hover:text-white pointer-events-auto underline" href="#">Contactar soporte</a>
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default AccountDeletionPage;
