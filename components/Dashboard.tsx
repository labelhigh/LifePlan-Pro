import React, { useState } from 'react';
import { Page, TodoItem } from '../types';
import { ChevronRightIcon, CheckCircleIcon, DocumentTextIcon, HeartIcon, LockClosedIcon, WalletIcon, FlowerIcon, FingerprintIcon, BrainIcon, ClockIcon, PlusCircleIcon, ChevronDownIcon } from './common/Icon';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface DashboardProps {
  setCurrentPage: (page: Page) => void;
}

const ProgressRing: React.FC<{ progress: number }> = ({ progress }) => {
  const radius = 50;
  const stroke = 8;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center">
      <svg height={radius * 2} width={radius * 2} className="-rotate-90">
        <circle
          stroke="#e5e7eb"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <circle
          stroke="#10b981"
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={circumference + ' ' + circumference}
          style={{ strokeDashoffset, strokeLinecap: 'round' }}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-brand-primary">{progress}%</span>
        <span className="text-sm text-slate-500">已完成</span>
      </div>
    </div>
  );
};

const initialTodoItems: TodoItem[] = [
  { id: 1, text: '為您的 AI 化身錄製語音樣本', completed: false, description: '錄製至少5分鐘的自然對話，以提高AI模型的準確性。', dueDate: '2024-08-30' },
  { id: 2, text: '在人生智慧庫中分享您的第一條建議', completed: false, description: '關於事業或愛情，寫下您最想傳承給後輩的一句話。' },
  { id: 3, text: '檢視並簽署您的遺囑文件', completed: true, description: '與律師確認所有條款，並完成數位簽署。', dueDate: '2024-07-20' },
];

const Dashboard: React.FC<DashboardProps> = ({ setCurrentPage }) => {
  const completionPercentage = 45;
  const [todoItems, setTodoItems] = useLocalStorage<TodoItem[]>('dashboardTodoItems', initialTodoItems);
  const [expandedTodoId, setExpandedTodoId] = useState<number | null>(null);
  
  const toggleTodo = (id: number) => {
    setTodoItems(prevItems =>
        prevItems.map(item =>
            item.id === id ? { ...item, completed: !item.completed } : item
        )
    );
  };

  const handleToggleExpand = (id: number) => {
    setExpandedTodoId(prevId => prevId === id ? null : id);
  };

  const handleAddTodo = () => {
    const newTodo: TodoItem = {
        id: Date.now(),
        text: '新的待辦事項',
        completed: false,
        description: '這是一個新的待辦事項的描述。',
        dueDate: new Date(new Date().setDate(new Date().getDate() + 7)).toISOString().split('T')[0] // Default due date is 1 week from now
    };
    setTodoItems(prev => [...prev, newTodo]);
    setExpandedTodoId(newTodo.id);
  };

  type SectionStatus = 'completed' | 'in-progress' | 'not-started';
  const sectionStatuses: Record<string, { status: SectionStatus; progress: number }> = {
    [Page.MyWishes]: { status: 'in-progress', progress: 75 },
    [Page.MedicalDecisions]: { status: 'completed', progress: 100 },
    [Page.Financials]: { status: 'in-progress', progress: 40 },
    [Page.DigitalVault]: { status: 'in-progress', progress: 90 },
    [Page.MyFarewell]: { status: 'not-started', progress: 0 },
    [Page.DigitalLegacy]: { status: 'completed', progress: 100 },
    [Page.WisdomBank]: { status: 'in-progress', progress: 20 },
    [Page.FutureMessages]: { status: 'not-started', progress: 0 },
    // Add other pages with default status if needed
    [Page.Dashboard]: { status: 'not-started', progress: 0 },
    [Page.FamilyNetwork]: { status: 'not-started', progress: 0 },
    [Page.LifeStory]: { status: 'not-started', progress: 0 },
  };

  return (
    <div className="space-y-8">
      {/* Welcome and Progress Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm">
          <h3 className="text-xl font-bold text-slate-800">歡迎回來，陳先生！</h3>
          <p className="text-slate-500 mt-1">讓我們繼續規劃，讓您無後顧之憂。</p>
          <div className="mt-6 p-4 bg-brand-light rounded-lg flex items-center">
             <div className="w-32 h-32">
                 <ProgressRing progress={completionPercentage} />
             </div>
             <div className="ml-6">
                <h4 className="font-semibold text-brand-dark">您的規劃進展順利。</h4>
                <p className="text-sm text-slate-600 mt-1">您已取得顯著進展。請繼續努力，確保所有意願都已記錄在案。</p>
             </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-4">您的下一步</h3>
          <ul className="space-y-2">
            {todoItems.map(item => (
              <li key={item.id} className="p-2 rounded-lg transition-colors duration-200 hover:bg-slate-50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-start flex-grow cursor-pointer min-w-0" onClick={() => toggleTodo(item.id)}>
                        <CheckCircleIcon className={`flex-shrink-0 h-5 w-5 mt-0.5 mr-3 ${item.completed ? 'text-brand-accent' : 'text-slate-300'}`} />
                        <span className={`flex-grow truncate ${item.completed ? 'text-slate-400 line-through' : ''}`}>{item.text}</span>
                    </div>
                    {(item.description || item.dueDate) && (
                        <button onClick={() => handleToggleExpand(item.id)} className="p-1 rounded-full hover:bg-slate-200 ml-2 flex-shrink-0">
                           <ChevronDownIcon className={`h-5 w-5 text-slate-500 transition-transform duration-300 ${expandedTodoId === item.id ? 'rotate-180' : ''}`} />
                        </button>
                    )}
                  </div>

                  {expandedTodoId === item.id && (
                     <div className="pl-8 pt-3 mt-2 border-t border-slate-200 animate-fade-in">
                        {item.description && (
                            <p className="text-sm text-slate-600 mb-2 whitespace-normal">{item.description}</p>
                        )}
                        {item.dueDate && (
                            <div className="flex items-center text-sm">
                                <ClockIcon className="h-4 w-4 mr-1.5 text-slate-400" />
                                <span className="font-medium text-slate-700">截止日期：{item.dueDate}</span>
                            </div>
                        )}
                    </div>
                  )}
              </li>
            ))}
          </ul>
          <button onClick={handleAddTodo} className="mt-4 flex items-center justify-center w-full px-4 py-2 text-sm font-medium text-brand-primary bg-brand-light rounded-lg hover:bg-blue-200 transition">
              <PlusCircleIcon className="h-5 w-5 mr-2" />
              新增待辦事項
          </button>
        </div>
      </div>

      {/* Quick Access Section */}
      <div>
        <h3 className="text-lg font-bold text-slate-800 mb-4">快速入口</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <QuickAccessCard
            icon={DocumentTextIcon}
            title="我的意願書"
            description="管理您的遺囑與資產分配。"
            onClick={() => setCurrentPage(Page.MyWishes)}
            status={sectionStatuses[Page.MyWishes].status}
            progress={sectionStatuses[Page.MyWishes].progress}
          />
          <QuickAccessCard
            icon={HeartIcon}
            title="醫療決策"
            description="設定您的健康照護偏好。"
            onClick={() => setCurrentPage(Page.MedicalDecisions)}
            status={sectionStatuses[Page.MedicalDecisions].status}
            progress={sectionStatuses[Page.MedicalDecisions].progress}
          />
          <QuickAccessCard
            icon={WalletIcon}
            title="財務儀表板"
            description="宏觀整理您的所有財務狀況。"
            onClick={() => setCurrentPage(Page.Financials)}
            status={sectionStatuses[Page.Financials].status}
            progress={sectionStatuses[Page.Financials].progress}
          />
          <QuickAccessCard
            icon={BrainIcon}
            title="人生智慧庫"
            description="留下您的建議與人生體悟。"
            onClick={() => setCurrentPage(Page.WisdomBank)}
            status={sectionStatuses[Page.WisdomBank].status}
            progress={sectionStatuses[Page.WisdomBank].progress}
          />
          <QuickAccessCard
            icon={ClockIcon}
            title="未來訊息"
            description="預設在未來發送的訊息。"
            onClick={() => setCurrentPage(Page.FutureMessages)}
            status={sectionStatuses[Page.FutureMessages].status}
            progress={sectionStatuses[Page.FutureMessages].progress}
          />
          <QuickAccessCard
            icon={LockClosedIcon}
            title="數位保險庫"
            description="安全地儲存重要帳號與檔案。"
            onClick={() => setCurrentPage(Page.DigitalVault)}
            status={sectionStatuses[Page.DigitalVault].status}
            progress={sectionStatuses[Page.DigitalVault].progress}
          />
           <QuickAccessCard
            icon={FlowerIcon}
            title="我的告別儀式"
            description="規劃您希望被紀念的方式。"
            onClick={() => setCurrentPage(Page.MyFarewell)}
            status={sectionStatuses[Page.MyFarewell].status}
            progress={sectionStatuses[Page.MyFarewell].progress}
          />
          <QuickAccessCard
            icon={FingerprintIcon}
            title="數位足跡"
            description="管理您的社群媒體與網路帳號。"
            onClick={() => setCurrentPage(Page.DigitalLegacy)}
            status={sectionStatuses[Page.DigitalLegacy].status}
            progress={sectionStatuses[Page.DigitalLegacy].progress}
          />
        </div>
      </div>
      
      {/* Important Notification */}
       <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-800 p-4 rounded-r-lg" role="alert">
        <p className="font-bold">重要通知</p>
        <p>您的「我的意願書」文件上次更新已超過一年。我們建議您重新檢視，以確保內容仍然符合您目前的意願。</p>
      </div>

    </div>
  );
};

interface QuickAccessCardProps {
    icon: React.ElementType;
    title: string;
    description: string;
    onClick: () => void;
    progress: number;
    status: 'completed' | 'in-progress' | 'not-started';
}

const QuickAccessCard: React.FC<QuickAccessCardProps> = ({ icon: Icon, title, description, onClick, progress, status }) => (
    <button onClick={onClick} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-left w-full flex flex-col">
      <div className="flex justify-between items-start">
        <div className="bg-brand-light p-3 rounded-full">
            <Icon className="h-7 w-7 text-brand-primary" />
        </div>
        <ChevronRightIcon className="h-6 w-6 text-slate-400" />
      </div>
      <div className="flex-grow">
        <h4 className="text-lg font-bold mt-4">{title}</h4>
        <p className="text-slate-500 text-sm mt-1">{description}</p>
      </div>
      <div className="mt-4 h-8 flex items-end">
        {status === 'completed' ? (
          <div className="flex items-center text-brand-accent">
            <CheckCircleIcon className="h-5 w-5 mr-2" />
            <span className="text-sm font-semibold">已完成</span>
          </div>
        ) : status === 'in-progress' ? (
          <div className="w-full">
            <div className="flex justify-between mb-1">
              <span className="text-sm font-medium text-slate-600">進度</span>
              <span className="text-sm font-medium text-brand-primary">{progress}%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-1.5">
              <div className="bg-brand-primary h-1.5 rounded-full" style={{ width: `${progress}%` }}></div>
            </div>
          </div>
        ) : null}
      </div>
    </button>
);


export default Dashboard;