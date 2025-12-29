import React, { useState } from 'react';
import Notifications from './Notifications';

const Header = () => {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-b-border-dark bg-[#111318]/90 backdrop-blur-md px-6 py-3 lg:px-10 transition-all duration-300">
      <div className="flex items-center gap-4 text-white cursor-pointer hover:opacity-80 transition-opacity">
        <div className="size-8 flex items-center justify-center rounded bg-gradient-to-br from-primary to-blue-400 text-white shadow-[0_0_15px_rgba(19,91,236,0.5)]">
          <span className="material-symbols-outlined text-[20px]">graphic_eq</span>
        </div>
        <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">CadenaFX</h2>
      </div>
      <div className="hidden md:flex flex-1 justify-end gap-8">
        <div className="flex items-center gap-9">
          <a className="text-white hover:text-primary transition-colors text-sm font-medium leading-normal relative group" href="#">
            Effects
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
          </a>
          <a className="text-white hover:text-primary transition-colors text-sm font-medium leading-normal relative group" href="#">
            Artists
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
          </a>
          <a className="text-white hover:text-primary transition-colors text-sm font-medium leading-normal relative group" href="#">
            Songs
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
          </a>
        </div>
        <div className="flex gap-2">
          <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-primary hover:bg-blue-600 hover:shadow-[0_0_20px_rgba(19,91,236,0.4)] hover:-translate-y-0.5 transition-all duration-300 text-white text-sm font-bold leading-normal tracking-[0.015em]">
            <span className="truncate">Sign Up</span>
          </button>
          <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-[#282e39] hover:bg-[#353b47] hover:-translate-y-0.5 transition-all text-white text-sm font-bold leading-normal tracking-[0.015em]">
            <span className="truncate">Log In</span>
          </button>
        </div>
        <div className="relative group">
          <button onClick={() => setShowNotifications(!showNotifications)} className="relative text-white bg-surface-highlight p-2 rounded-full transition-colors ring-2 ring-primary/20">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-2 right-2 size-2 bg-primary rounded-full border border-background-dark"></span>
          </button>
          {showNotifications && <Notifications />}
        </div>
      </div>
      <div className="flex md:hidden text-white">
        <span className="material-symbols-outlined">menu</span>
      </div>
    </header>
  );
};

export default Header;
