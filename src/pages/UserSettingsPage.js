import React from 'react';
import Layout from '../components/Layout';

const UserSettingsPage = () => {
  return (
    <Layout>
      <div className="flex flex-col md:flex-row max-w-[1440px] mx-auto min-h-[calc(100vh-73px)]">
        <aside className="w-full md:w-72 flex-shrink-0 border-b md:border-b-0 md:border-r border-surface-border bg-background-dark md:sticky md:top-[73px] md:h-[calc(100vh-73px)] overflow-y-auto">
          {/* Sidebar content from Screen 2 */}
        </aside>
        <main className="flex-1 p-4 md:p-10 max-w-4xl mx-auto w-full pb-20">
          <div className="mb-8">
            <h1 className="text-white text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em] mb-2">Ajustes de Perfil</h1>
            <p className="text-text-secondary text-base font-normal">Gestiona tu información personal y cómo te ven otros músicos en la plataforma.</p>
          </div>
          <form className="space-y-12">
            {/* Profile Section */}
            <section className="space-y-6" id="profile">
              {/* Profile section content from Screen 2 */}
            </section>
            {/* Account Section */}
            <section className="space-y-6 pt-6" id="account">
              {/* Account section content from Screen 2 */}
            </section>
            {/* ... other sections ... */}
          </form>
        </main>
      </div>
    </Layout>
  );
};

export default UserSettingsPage;
