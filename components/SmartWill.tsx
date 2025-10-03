import React from 'react';
import { SmartWillRule } from '../types';
import { FileCodeIcon, PlusCircleIcon, ShieldCheckIcon } from './common/Icon';
import { useLocalStorage } from '../hooks/useLocalStorage';

const initialRules: SmartWillRule[] = [
  { id: 1, condition: '由指定的驗證人（Emily Chen, Michael Lee）共同確認使用者離世', action: '將 Coinbase 錢包的存取權限轉移給 David Chen' },
  { id: 2, condition: '確認使用者離世後 30 天', action: '向所有家人網絡成員發送一份不可否認的最終意願通知' },
  { id: 3, condition: '由遺囑執行人觸發', action: '將所有 NFT 藝術品的所有權轉移給 Sophia Chen' },
];

const SmartWill: React.FC = () => {
    const [rules, setRules] = useLocalStorage<SmartWillRule[]>('smartWillRules', initialRules);

    const handleAddRule = () => {
        const newRule: SmartWillRule = {
            id: Date.now(),
            condition: '新的觸發條件...',
            action: '執行新的自動化操作...',
        };
        setRules(prev => [...prev, newRule]);
    };

    return (
        <div className="space-y-6">
             <div className="bg-white p-8 rounded-xl shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold">智慧遺囑 (區塊鏈)</h2>
                        <p className="text-slate-500 mt-1">建立無法竄改的智慧合約，在特定條件觸發時自動執行您的資產交接意願。</p>
                    </div>
                     <button onClick={handleAddRule} className="mt-4 md:mt-0 flex items-center justify-center px-5 py-2.5 bg-brand-accent text-white rounded-lg hover:bg-emerald-600 transition">
                        <PlusCircleIcon className="h-5 w-5 mr-2" />
                        建立新規則
                    </button>
                </div>
            </div>
            
            <div className="bg-blue-50 border-l-4 border-brand-secondary text-brand-dark p-4 rounded-r-lg" role="alert">
                <div className="flex">
                    <div className="py-1"><ShieldCheckIcon className="h-6 w-6 text-brand-primary mr-4" /></div>
                    <div>
                        <p className="font-bold">什麼是智慧遺囑？</p>
                        <p className="text-sm">這是一種利用區塊鏈技術紀錄的數位指令。它公開透明、無法被任何人單方面修改，並能在滿足您預設的條件時自動執行。這為數位時代的資產傳承提供了最高的安全性與效率。</p>
                    </div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
                 <h3 className="text-xl font-bold mb-4 text-brand-dark flex items-center">
                    <FileCodeIcon className="w-6 h-6 mr-2" />
                    我的智慧合約規則
                </h3>
                <div className="space-y-4">
                    {rules.map(rule => (
                        <div key={rule.id} className="border border-slate-200 rounded-lg p-4">
                            <div className="flex items-start">
                                <span className="text-sm font-bold bg-yellow-200 text-yellow-800 px-2 py-1 rounded-md mr-3">當 (WHEN)</span>
                                <p className="text-slate-700">{rule.condition}</p>
                            </div>
                            <div className="flex items-start mt-3">
                                <span className="text-sm font-bold bg-green-200 text-green-800 px-2 py-1 rounded-md mr-3">就 (THEN)</span>
                                <p className="text-slate-700 font-medium">{rule.action}</p>
                            </div>
                            <div className="text-right mt-3">
                                <button className="text-sm font-medium text-brand-primary hover:underline">管理規則</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SmartWill;