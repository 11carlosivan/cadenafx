import React from 'react';
import Header from './Header';

const Layout = ({ children }) => {
  return (
    <div className="bg-background-dark font-display text-white overflow-x-hidden antialiased">
      <Header />
      <main>{children}</main>
    </div>
  );
};

export default Layout;
