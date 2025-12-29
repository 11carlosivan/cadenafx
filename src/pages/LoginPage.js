import React from 'react';
import Layout from '../components/Layout';

const LoginPage = () => {
  return (
    <Layout>
      <div className="flex min-h-screen w-full flex-col lg:flex-row">
        <div className="flex flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:flex-none lg:px-20 xl:px-24 bg-[#111318]">
          <div className="mx-auto w-full max-w-sm lg:w-96">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-white">Bienvenido de nuevo</h1>
              <p className="mt-2 text-sm text-text-secondary">
                Descubre, comparte y replica el sonido de tus artistas favoritos.
              </p>
            </div>
            <div className="mt-10">
              <form action="#" className="space-y-6" method="POST">
                <div>
                  <label className="block text-sm font-medium leading-6 text-white" htmlFor="email">Correo electrónico</label>
                  <div className="mt-2 relative">
                    <div className="pointer-events-none absolute top-0 left-0 flex h-[44px] items-center pl-3">
                      <span className="material-symbols-outlined text-text-secondary text-[20px]">mail</span>
                    </div>
                    <input autoComplete="email" className="peer block w-full rounded-xl border-0 bg-surface-dark py-3 pl-10 text-white shadow-sm ring-1 ring-inset ring-border-dark placeholder:text-text-secondary focus:ring-2 focus:ring-inset focus:ring-primary invalid:[&:not(:placeholder-shown):not(:focus)]:ring-red-500 sm:text-sm sm:leading-6" id="email" name="email" pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$" placeholder="usuario@ejemplo.com" required="" type="email" />
                    <p className="mt-2 hidden text-xs text-red-400 peer-[&:not(:placeholder-shown):not(:focus):invalid]:block">
                      Por favor, ingresa un correo electrónico válido.
                    </p>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium leading-6 text-white" htmlFor="password">Contraseña</label>
                  <div className="mt-2 relative">
                    <div className="pointer-events-none absolute top-0 left-0 flex h-[44px] items-center pl-3">
                      <span className="material-symbols-outlined text-text-secondary text-[20px]">lock</span>
                    </div>
                    <input autoComplete="current-password" className="peer block w-full rounded-xl border-0 bg-surface-dark py-3 pl-10 pr-10 text-white shadow-sm ring-1 ring-inset ring-border-dark placeholder:text-text-secondary focus:ring-2 focus:ring-inset focus:ring-primary invalid:[&:not(:placeholder-shown):not(:focus)]:ring-red-500 sm:text-sm sm:leading-6" id="password" minLength="6" name="password" placeholder="Ingresa tu contraseña" required="" type="password" />
                    <div className="absolute top-0 right-0 flex h-[44px] items-center pr-3 cursor-pointer">
                      <span className="material-symbols-outlined text-text-secondary hover:text-white text-[20px]">visibility</span>
                    </div>
                    <p className="mt-2 hidden text-xs text-red-400 peer-[&:not(:placeholder-shown):not(:focus):invalid]:block">
                      La contraseña es obligatoria.
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <input className="h-4 w-4 rounded border-border-dark bg-surface-dark text-primary focus:ring-primary" id="remember-me" name="remember-me" type="checkbox" />
                    <label className="ml-2 block text-sm text-text-secondary" htmlFor="remember-me">Recordarme</label>
                  </div>
                  <div className="text-sm">
                    <a className="font-medium text-primary hover:text-blue-400 transition-colors" href="#">¿Olvidaste tu contraseña?</a>
                  </div>
                </div>
                <div>
                  <button className="flex w-full justify-center rounded-xl bg-primary px-3 py-3.5 text-sm font-bold leading-6 text-white shadow-sm hover:bg-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all" type="submit">
                    Iniciar Sesión
                  </button>
                </div>
              </form>
              <div className="mt-8">
                <div className="relative">
                  <div aria-hidden="true" className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-border-dark"></div>
                  </div>
                  <div className="relative flex justify-center">
                    <span className="bg-[#111318] px-2 text-sm text-text-secondary">O continúa con</span>
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <a className="flex w-full items-center justify-center gap-2 rounded-xl bg-surface-dark px-3 py-2 text-sm font-semibold text-white shadow-sm ring-1 ring-inset ring-border-dark hover:bg-[#232731] transition-colors focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-border-dark" href="#">
                    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24">
                      <path d="M12.0003 20.45C16.667 20.45 20.4503 16.6667 20.4503 12C20.4503 7.33336 16.667 3.55005 12.0003 3.55005C7.33366 3.55005 3.55029 7.33336 3.55029 12C3.55029 16.6667 7.33366 20.45 12.0003 20.45Z" fill="#1DB954" fillOpacity="0.9"></path>
                      <path d="M16.9601 15.65C16.7401 16.02 16.2701 16.14 15.9101 15.91C13.2001 14.26 9.78011 13.88 5.76011 14.8C5.35011 14.89 4.95011 14.63 4.86011 14.22C4.77011 13.81 5.03011 13.41 5.44011 13.32C9.89011 12.3 13.6801 12.74 16.7001 14.59C17.0701 14.81 17.1801 15.28 16.9601 15.65ZM18.2301 12.69C17.9501 13.14 17.3601 13.28 16.9101 13C13.8401 11.11 9.21011 10.57 5.56011 11.68C5.06011 11.83 4.54011 11.55 4.39011 11.05C4.24011 10.55 4.52011 10.03 5.02011 9.88C9.22011 8.6 14.3601 9.23 17.9301 11.42C18.3801 11.7 18.5201 12.28 18.2301 12.69ZM18.3501 9.63C14.6401 7.43 8.51011 7.23 4.99011 8.3C4.43011 8.47 3.83011 8.15 3.66011 7.59C3.49011 7.03 3.81011 6.43 4.37011 6.26C8.48011 5.01 15.2301 5.25 19.4901 7.78C19.9901 8.08 20.1501 8.73 19.8601 9.23C19.5601 9.73 18.9101 9.89 18.3501 9.63Z" fill="white"></path>
                    </svg>
                    <span className="text-sm font-semibold leading-6">Spotify</span>
                  </a>
                  <a className="flex w-full items-center justify-center gap-2 rounded-xl bg-surface-dark px-3 py-2 text-sm font-semibold text-white shadow-sm ring-1 ring-inset ring-border-dark hover:bg-[#232731] transition-colors focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-border-dark" href="#">
                    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24">
                      <path d="M12.0003 20.45C16.667 20.45 20.4503 16.6667 20.4503 12C20.4503 7.33336 16.667 3.55005 12.0003 3.55005C7.33366 3.55005 3.55029 7.33336 3.55029 12C3.55029 16.6667 7.33366 20.45 12.0003 20.45Z" fill="white"></path>
                      <path d="M12.48 10.87V13.33H16.27C16.11 14.19 15.34 15.65 12.48 15.65C10.05 15.65 8.08 13.67 8.08 11.23C8.08 8.79 10.05 6.81 12.48 6.81C13.87 6.81 14.8 7.41 15.33 7.92L17.2 6.12C15.99 5 14.39 4.32 12.48 4.32C8.66 4.32 5.57 7.41 5.57 11.23C5.57 15.05 8.66 18.14 12.48 18.14C16.47 18.14 19.1 15.34 19.1 11.41C19.1 11.13 19.08 10.97 19.03 10.87H12.48Z" fill="#111318"></path>
                    </svg>
                    <span className="text-sm font-semibold leading-6">Google</span>
                  </a>
                </div>
              </div>
              <p className="mt-10 text-center text-sm text-text-secondary">
                ¿No tienes una cuenta?
                <a className="font-bold leading-6 text-primary hover:text-blue-400 hover:underline" href="#">Regístrate gratis</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default LoginPage;
