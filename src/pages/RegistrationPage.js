import React from 'react';
import Layout from '../components/Layout';

const RegistrationPage = () => {
  return (
    <Layout>
      <div className="flex-1 flex justify-center items-center p-4 md:p-8 relative">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] pointer-events-none"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[128px] pointer-events-none"></div>
        <div className="w-full max-w-[1200px] bg-[#181b22] rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row relative z-10 border border-[#282e39]">
          <div className="lg:w-5/12 relative min-h-[300px] lg:min-h-full flex flex-col justify-end p-8 md:p-12 overflow-hidden">
            <div className="absolute inset-0 z-0">
              <img alt="Musician adjusting guitar pedals on a dark stage" className="w-full h-full object-cover opacity-60" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2MwwJv-uCPCij4glRTYIkxD7z_4Ki-Foo3ESBhwRpk1pVNIeuolhEaNy9Rl41-ZBuk5dSb7yWDySx9nAKusnoXXp_NM7BALCaFuVN_atD3m-F9vhGwba26FfIxAhSiry84nw5hc6CT4oz5R8zG39AaxVB3OgH-ZjhMiR1ihymG8rgSmQzWW4etc8qAk255McbgmhyyjHFmrmTFmvSgExlc-7HHlSCs4MVuxFhIgSYAVzCUTTP0_J08qcH30CEaFXvLpV_qclIC2o" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
              <div className="absolute inset-0 bg-primary/20 mix-blend-overlay"></div>
            </div>
            <div className="relative z-10 flex flex-col gap-4">
              <span className="material-symbols-outlined text-primary text-5xl">auto_fix_high</span>
              <h1 className="text-3xl md:text-4xl font-bold leading-tight text-white">Define tu sonido</h1>
              <p className="text-gray-300 text-sm md:text-base max-w-sm">
                Únete a la comunidad más grande de gear-heads. Comparte tus presets y descubre cómo suenan tus ídolos.
              </p>
            </div>
          </div>
          <div className="lg:w-7/12 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
            <div className="max-w-md mx-auto w-full">
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-2 text-white">Crear una cuenta</h2>
                <p className="text-gray-400 text-sm">Ingresa tus datos para comenzar tu viaje sonoro.</p>
              </div>
              <form className="flex flex-col gap-5">
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-medium text-gray-300">Nombre de usuario</span>
                  <div className="relative group">
                    <input className="w-full rounded-xl border border-[#3b4354] bg-[#1c1f27] px-4 py-3.5 pl-11 text-base outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-gray-400 text-white" placeholder="Ej. GuitarHero99" type="text" />
                    <span className="material-symbols-outlined absolute left-3.5 top-3.5 text-gray-400 group-focus-within:text-primary transition-colors">person</span>
                  </div>
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-medium text-gray-300">Correo electrónico</span>
                  <div className="relative group">
                    <input className="w-full rounded-xl border border-red-500 bg-[#1c1f27] px-4 py-3.5 pl-11 text-base outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all placeholder:text-gray-400 text-white" placeholder="tu@email.com" type="email" defaultValue="usuario@invalido" />
                    <span className="material-symbols-outlined absolute left-3.5 top-3.5 text-red-500 transition-colors">mail</span>
                    <span className="material-symbols-outlined absolute right-3.5 top-3.5 text-red-500 text-xl">error</span>
                  </div>
                  <span className="text-xs text-red-500 flex items-center gap-1 mt-0.5">
                    <span className="material-symbols-outlined text-[14px]">info</span>
                    Por favor ingresa un formato de correo válido.
                  </span>
                </label>
                <div className="flex flex-col gap-4">
                  <label className="flex flex-col gap-1.5 flex-1">
                    <span className="text-sm font-medium text-gray-300">Contraseña</span>
                    <div className="relative group">
                      <input className="w-full rounded-xl border border-[#3b4354] bg-[#1c1f27] px-4 py-3.5 pl-11 text-base outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-gray-400 text-white" placeholder="••••••••" type="password" />
                      <span className="material-symbols-outlined absolute left-3.5 top-3.5 text-gray-400 group-focus-within:text-primary transition-colors">lock</span>
                      <button className="absolute right-3.5 top-3.5 text-gray-400 hover:text-gray-200" type="button">
                        <span className="material-symbols-outlined">visibility</span>
                      </button>
                    </div>
                  </label>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default RegistrationPage;
