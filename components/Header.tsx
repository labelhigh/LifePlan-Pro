import React from 'react';
import { BellIcon, MenuIcon } from './common/Icon';

interface HeaderProps {
  title: string;
  setIsSidebarOpen: (isOpen: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ title, setIsSidebarOpen }) => {
  return (
    <header className="flex-shrink-0 bg-white h-20 flex items-center justify-between px-6 md:px-8 border-b border-slate-200">
       <div className="flex items-center">
          <button onClick={() => setIsSidebarOpen(true)} className="md:hidden mr-4 p-2 -ml-2 text-slate-600 hover:text-slate-800">
              <MenuIcon className="h-6 w-6"/>
          </button>
          <h2 className="text-xl md:text-2xl font-bold text-slate-800">{title}</h2>
       </div>
      <div className="flex items-center space-x-4">
        <button className="relative p-2 rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary">
          <BellIcon className="h-6 w-6" />
          <span className="absolute top-2 right-2 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
        </button>
        <div className="flex items-center">
           <img
            className="h-10 w-10 rounded-full object-cover"
            src="https://picsum.photos/id/237/100/100"
            alt="User avatar"
          />
          <div className="ml-3 hidden sm:block">
            <p className="text-sm font-semibold text-slate-700">陳先生</p>
            <p className="text-xs text-slate-500">高級會員</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;