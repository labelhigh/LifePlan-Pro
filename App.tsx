import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import MyWishes from './components/MyWishes';
import MedicalDecisions from './components/MedicalDecisions';
import DigitalVault from './components/DigitalVault';
import FamilyNetwork from './components/FamilyNetwork';
import LifeStory from './components/LifeStory';
import FinancialDashboard from './components/FinancialDashboard';
import MyFarewell from './components/MyFarewell';
import DigitalLegacy from './components/DigitalLegacy';
import AIAvatar from './components/AILegacyAvatar';
import ARMemoryLane from './components/ARMemoryLane';
import SmartWill from './components/SmartWill';
import FutureMessages from './components/FutureMessages';
import WisdomBank from './components/WisdomBank';
import ServicesMarketplace from './components/ServicesMarketplace';
import LegacyGifts from './components/LegacyGifts';
import { Page } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Dashboard);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case Page.Dashboard:
        return <Dashboard setCurrentPage={setCurrentPage} />;
      case Page.MyWishes:
        return <MyWishes />;
      case Page.MedicalDecisions:
        return <MedicalDecisions />;
      case Page.DigitalVault:
        return <DigitalVault />;
      case Page.FamilyNetwork:
        return <FamilyNetwork />;
      case Page.LifeStory:
        return <LifeStory />;
      case Page.Financials:
        return <FinancialDashboard />;
      case Page.MyFarewell:
        return <MyFarewell />;
      case Page.DigitalLegacy:
        return <DigitalLegacy />;
      case Page.AIAvatar:
        return <AIAvatar />;
      case Page.ARMemoryLane:
        return <ARMemoryLane />;
      case Page.SmartWill:
        return <SmartWill />;
      case Page.FutureMessages:
        return <FutureMessages />;
      case Page.WisdomBank:
        return <WisdomBank />;
      case Page.ServicesMarketplace:
        return <ServicesMarketplace />;
      case Page.LegacyGifts:
        return <LegacyGifts />;
      default:
        return <Dashboard setCurrentPage={setCurrentPage} />;
    }
  };

  const pageTitles: Record<Page, string> = {
    [Page.Dashboard]: '總覽儀表板',
    [Page.MyWishes]: '我的意願書',
    [Page.MedicalDecisions]: '醫療決策',
    [Page.DigitalVault]: '數位保險庫',
    [Page.FamilyNetwork]: '我的家人網絡',
    [Page.LifeStory]: '我的人生故事',
    [Page.Financials]: '財務儀表板',
    [Page.MyFarewell]: '我的告別儀式',
    [Page.DigitalLegacy]: '數位足跡',
    [Page.AIAvatar]: 'AI 數位化身',
    [Page.ARMemoryLane]: 'AR 時光足跡',
    [Page.SmartWill]: '智慧遺囑 (區塊鏈)',
    [Page.FutureMessages]: '未來訊息',
    [Page.WisdomBank]: '人生智慧庫',
    [Page.ServicesMarketplace]: '專業服務市集',
    [Page.LegacyGifts]: '傳承贈禮',
  };

  return (
    <div className="flex h-screen bg-slate-100 font-sans text-slate-800">
      <Sidebar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title={pageTitles[currentPage]} setIsSidebarOpen={setIsSidebarOpen} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-100 p-6 md:p-8">
          {renderPage()}
        </main>
      </div>
    </div>
  );
};

export default App;