import React, { useState } from 'react';
import { Page, SidebarCategory } from '../types';
import {
  HomeIcon, DocumentTextIcon, HeartIcon, LockClosedIcon, UsersIcon, BookOpenIcon,
  ShieldCheckIcon, WalletIcon, FlowerIcon, FingerprintIcon, RobotIcon, MapPinIcon,
  FileCodeIcon, ClockIcon, BrainIcon, BriefcaseIcon, GiftIcon, ChevronDownIcon, XIcon
} from './common/Icon';

interface SidebarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (isOpen: boolean) => void;
}

const navConfig: SidebarCategory[] = [
  {
    title: '核心規劃',
    items: [
      { id: Page.Dashboard, label: '儀表板', icon: HomeIcon },
      { id: Page.MyWishes, label: '我的意願書', icon: DocumentTextIcon },
      { id: Page.MedicalDecisions, label: '醫療決策', icon: HeartIcon },
      { id: Page.Financials, label: '財務儀表板', icon: WalletIcon },
      { id: Page.MyFarewell, label: '我的告別儀式', icon: FlowerIcon },
    ]
  },
  {
    title: '情感傳承',
    items: [
      { id: Page.FamilyNetwork, label: '家人網絡', icon: UsersIcon },
      { id: Page.LifeStory, label: '人生故事', icon: BookOpenIcon },
      { id: Page.WisdomBank, label: '人生智慧庫', icon: BrainIcon },
      { id: Page.FutureMessages, label: '未來訊息', icon: ClockIcon },
      { id: Page.LegacyGifts, label: '傳承贈禮', icon: GiftIcon },
    ]
  },
  {
    title: '未來實驗室',
    items: [
       { id: Page.DigitalVault, label: '數位保險庫', icon: LockClosedIcon },
       { id: Page.DigitalLegacy, label: '數位足跡', icon: FingerprintIcon },
       { id: Page.AIAvatar, label: 'AI 數位化身', icon: RobotIcon },
       { id: Page.ARMemoryLane, label: 'AR 時光足跡', icon: MapPinIcon },
       { id: Page.SmartWill, label: '智慧遺囑', icon: FileCodeIcon },
    ]
  },
  {
      title: '支援服務',
      items: [
          { id: Page.ServicesMarketplace, label: '專業服務市集', icon: BriefcaseIcon },
      ]
  }
];

const Sidebar: React.FC<SidebarProps> = ({ currentPage, setCurrentPage, isSidebarOpen, setIsSidebarOpen }) => {
  const [openCategories, setOpenCategories] = useState<string[]>(['核心規劃', '情感傳承']);

  const toggleCategory = (title: string) => {
    setOpenCategories(prev =>
      prev.includes(title) ? prev.filter(c => c !== title) : [...prev, title]
    );
  };

  const handleNavClick = (page: Page) => {
    setCurrentPage(page);
    setIsSidebarOpen(false);
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between h-20 border-b border-slate-200 px-4">
        <div className="flex items-center">
          <ShieldCheckIcon className="h-8 w-8 text-brand-primary" />
          <h1 className="text-2xl font-bold text-brand-primary ml-2">LifePlan Pro</h1>
        </div>
        <button onClick={() => setIsSidebarOpen(false)} className="md:hidden p-2 text-slate-500 hover:text-slate-800">
            <XIcon className="h-6 w-6"/>
        </button>
      </div>
      <div className="flex-1 overflow-y-auto">
        <ul className="py-4 space-y-2">
          {navConfig.map((category) => (
            <li key={category.title} className="px-4">
              <button
                onClick={() => toggleCategory(category.title)}
                className="flex items-center justify-between w-full py-2 text-sm font-bold text-slate-500 uppercase tracking-wider hover:text-slate-800"
              >
                <span>{category.title}</span>
                <ChevronDownIcon className={`h-5 w-5 transition-transform duration-200 ${openCategories.includes(category.title) ? 'rotate-180' : ''}`} />
              </button>
              {openCategories.includes(category.title) && (
                <ul className="pl-2 mt-2 space-y-1 border-l-2 border-slate-100">
                  {category.items.map((item) => (
                    <li key={item.id}>
                      <button
                        onClick={() => handleNavClick(item.id)}
                        className={`flex items-center w-full py-2.5 px-3 rounded-lg transition-all duration-200 text-sm ${
                          currentPage === item.id
                            ? 'bg-brand-light text-brand-primary font-semibold shadow-sm'
                            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        <item.icon className="h-5 w-5 mr-3" />
                        <span>{item.label}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
       <div className="p-4 border-t border-slate-200">
         <div className="bg-slate-100 p-4 rounded-lg text-center">
            <p className="text-sm text-slate-600">您的隱私是我們的首要之務。</p>
            <p className="text-xs text-slate-500 mt-1">採用銀行級加密技術保護。</p>
         </div>
      </div>
    </div>
  );
  
  return (
    <>
        {/* Mobile Sidebar */}
        <div className={`fixed inset-0 z-40 md:hidden ${isSidebarOpen ? 'block' : 'hidden'}`}>
            <div className="absolute inset-0 bg-black opacity-50" onClick={() => setIsSidebarOpen(false)}></div>
            <nav className={`relative w-72 bg-white h-full shadow-xl transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <SidebarContent />
            </nav>
        </div>

        {/* Desktop Sidebar */}
        <nav className="hidden md:flex w-72 bg-white flex-col border-r border-slate-200 flex-shrink-0">
            <SidebarContent />
        </nav>
    </>
  );
};

export default Sidebar;