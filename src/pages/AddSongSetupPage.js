import React from 'react';
import Layout from '../components/Layout';

const AddSongSetupPage = () => {
  return (
    <Layout>
      <div className="flex flex-1 overflow-hidden">
        <aside className="w-72 bg-surface-dark border-r border-border-dark flex flex-col shrink-0 z-10 overflow-hidden">
        </aside>
        <main className="flex-1 flex flex-col min-w-0 bg-[#0f1115] relative">
        </main>
      </div>
    </Layout>
  );
};

export default AddSongSetupPage;
