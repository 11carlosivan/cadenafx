import React from 'react';
import Layout from '../components/Layout';

const PasswordRecoveryPage = () => {
  return (
    <Layout>
      <main className="flex-grow flex items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="w-full max-w-md bg-[#1a1d23] border border-[#282e39] rounded-xl shadow-2xl relative z-10 overflow-hidden">
          <div className="h-1 w-full bg-gradient-to-r from-transparent via-primary to-transparent opacity-70"></div>
          <div className="p-8 flex flex-col gap-6">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                <span className="material-symbols-outlined text-2xl">lock_reset</span>
              </div>
              <h1 className="text-white text-2xl md:text-3xl font-bold tracking-tight">Recuperar Contraseña</h1>
              <p className="text-[#9da6b9] text-sm md:text-base leading-relaxed px-4">
                Ingresa el correo electrónico asociado a tu cuenta y te enviaremos las instrucciones para restablecer tu contraseña.
              </p>
            </div>
            <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-white text-sm font-medium block" htmlFor="email">Correo Electrónico</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#9da6b9]">
                    <span className="material-symbols-outlined text-[20px]">mail</span>
                  </div>
                  <input className="w-full pl-10 pr-4 py-3 bg-[#111318] border border-[#3b4354] rounded-lg text-white placeholder-[#5a6275] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200" id="email" placeholder="ejemplo@musico.com" required="" type="email" />
                </div>
              </div>
              <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3.5 px-4 rounded-lg transition-all duration-200 shadow-[0_0_20px_-5px_rgba(19,91,236,0.5)] hover:shadow-[0_0_25px_-5px_rgba(19,91,236,0.6)] flex items-center justify-center gap-2 group" type="submit">
                <span>Enviar Enlace de Recuperación</span>
                <span className="material-symbols-outlined text-[20px] transition-transform group-hover:translate-x-1">arrow_forward</span>
              </button>
            </form>
            <div className="pt-2 text-center border-t border-[#282e39] mt-2">
              <a className="inline-flex items-center gap-2 text-sm text-[#9da6b9] hover:text-white transition-colors py-2 px-4 rounded-lg hover:bg-[#282e39]/50" href="#">
                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                <span>Volver a Inicio de Sesión</span>
              </a>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default PasswordRecoveryPage;
