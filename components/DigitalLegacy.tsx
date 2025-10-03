import React from 'react';
import { DigitalLegacyItem } from '../types';
import { PlusCircleIcon } from './common/Icon';
import { useLocalStorage } from '../hooks/useLocalStorage';

const SocialIcon: React.FC<{platform: string}> = ({ platform }) => {
    // In a real app, you'd have specific icons for each platform
    const initial = platform.charAt(0).toUpperCase();
    const colors: Record<string, string> = {
        'F': 'bg-blue-600',
        'G': 'bg-red-500',
        'A': 'bg-black',
        'C': 'bg-yellow-500',
        'X': 'bg-gray-700'
    };
    return (
        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${colors[initial] || 'bg-slate-500'}`}>
            {initial}
        </div>
    )
}

const initialDigitalLegacyItems: DigitalLegacyItem[] = [
    { id: 1, platform: 'Facebook', instructions: '設定為紀念帳號', designatedContact: 'David Chen', icon: SocialIcon },
    { id: 2, platform: 'Google / Gmail', instructions: '透過閒置帳戶管理員分享存取權', designatedContact: 'Emily Chen', icon: SocialIcon },
    { id: 3, platform: 'Apple iCloud', instructions: '申請存取數位遺產', designatedContact: 'David Chen', icon: SocialIcon },
    { id: 4, platform: 'Crypto Wallet (Coinbase)', instructions: '根據保險庫中的私鑰進行轉移', designatedContact: '遺囑執行人', icon: SocialIcon },
];

const DigitalLegacy: React.FC = () => {
    const [digitalLegacyItems, setDigitalLegacyItems] = useLocalStorage<DigitalLegacyItem[]>('digitalLegacyItems', initialDigitalLegacyItems);

    const handleAddAccount = () => {
        const newItem: DigitalLegacyItem = {
            id: Date.now(),
            platform: 'X (Twitter)',
            instructions: '聯絡支援以關閉帳號',
            designatedContact: '遺囑執行人',
            icon: SocialIcon,
        };
        setDigitalLegacyItems(prev => [...prev, newItem]);
    };

    return (
        <div className="space-y-6">
            <div className="bg-white p-8 rounded-xl shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold">數位足跡</h2>
                        <p className="text-slate-500 mt-1">管理您的社交媒體、電子郵件和其他線上帳號的傳承。</p>
                    </div>
                    <button onClick={handleAddAccount} className="mt-4 md:mt-0 flex items-center justify-center px-5 py-2.5 bg-brand-accent text-white rounded-lg hover:bg-emerald-600 transition">
                        <PlusCircleIcon className="h-5 w-5 mr-2" />
                        新增帳號
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <ul role="list" className="divide-y divide-slate-200">
                    {digitalLegacyItems.map((item) => (
                        <li key={item.id} className="flex items-center justify-between p-4 sm:p-6 hover:bg-slate-50">
                            <div className="flex items-center">
                                <item.icon platform={item.platform} />
                                <div className="ml-4">
                                    <div className="text-base font-bold text-slate-800">{item.platform}</div>
                                    <div className="text-sm text-slate-500">{item.instructions}</div>
                                </div>
                            </div>
                             <div className="text-right">
                                <div className="text-sm font-semibold text-slate-800">{item.designatedContact}</div>
                                <div className="text-xs text-slate-400">指定聯絡人</div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default DigitalLegacy;