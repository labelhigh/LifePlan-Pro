import React from 'react';
import { LegacyGift } from '../types';
import { GiftIcon, PlusCircleIcon } from './common/Icon';
import { useLocalStorage } from '../hooks/useLocalStorage';

const initialGifts: LegacyGift[] = [
    { id: 1, recipient: 'Emily Chen (配偶)', occasion: '結婚紀念日', deliveryDate: '每年 5月 20日', item: '一束她最愛的百合花', status: '已規劃' },
    { id: 2, recipient: 'Sophia Chen (女兒)', occasion: '18歲生日', deliveryDate: '2028年 10月 15日', item: '我珍藏的一支手錶和一封信', status: '已規劃' },
    { id: 3, recipient: 'David Chen (兒子)', occasion: '他第一個孩子出生時', deliveryDate: '事件觸發', item: '我童年時的棒球手套', status: '已規劃' },
];

const LegacyGifts: React.FC = () => {
    const [gifts, setGifts] = useLocalStorage<LegacyGift[]>('legacyGifts', initialGifts);

    const handleAddGift = () => {
        const newGift: LegacyGift = {
            id: Date.now(),
            recipient: '新收件人',
            occasion: '特殊日子',
            deliveryDate: '未來某一天',
            item: '一份特別的禮物',
            status: '已規劃',
        };
        setGifts(prev => [...prev, newGift]);
    };

    return (
        <div className="space-y-6">
            <div className="bg-white p-8 rounded-xl shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold">傳承贈禮</h2>
                        <p className="text-slate-500 mt-1">預先規劃一系列實體禮物，在您走後的特定日子，為家人帶來溫暖的驚喜。</p>
                    </div>
                     <button onClick={handleAddGift} className="mt-4 md:mt-0 flex items-center justify-center px-5 py-2.5 bg-brand-accent text-white rounded-lg hover:bg-emerald-600 transition">
                        <PlusCircleIcon className="h-5 w-5 mr-2" />
                        規劃新的贈禮
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {gifts.map(gift => (
                    <div key={gift.id} className="bg-white p-6 rounded-xl shadow-sm flex flex-col justify-between hover:shadow-lg transition-shadow duration-300">
                        <div>
                            <div className="flex items-center text-brand-dark">
                                <GiftIcon className="w-6 h-6 mr-2" />
                                <h3 className="text-xl font-bold">{gift.item}</h3>
                            </div>
                            <div className="mt-4 space-y-2 text-sm">
                                <div className="flex">
                                    <span className="w-16 font-semibold text-slate-500">收件人</span>
                                    <span className="text-slate-700">{gift.recipient}</span>
                                </div>
                                <div className="flex">
                                    <span className="w-16 font-semibold text-slate-500">場合</span>
                                    <span className="text-slate-700">{gift.occasion}</span>
                                </div>
                                <div className="flex">
                                    <span className="w-16 font-semibold text-slate-500">日期</span>
                                    <span className="text-slate-700">{gift.deliveryDate}</span>
                                </div>
                            </div>
                        </div>
                        <div className="mt-5 border-t pt-4 flex justify-between items-center">
                             <span className={`text-xs font-semibold py-1 px-2 rounded-full bg-green-100 text-green-800`}>
                                {gift.status}
                            </span>
                            <button className="text-sm font-medium text-brand-primary hover:underline">管理</button>
                        </div>
                    </div>
                ))}
            </div>
             <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-800 p-4 rounded-r-lg" role="alert">
                <p className="font-bold">服務說明</p>
                <p className="text-sm">此功能將與我們的合作夥伴（花店、禮品店等）連結。您可以預先支付費用，我們將確保您的心意在指定的時刻準確送達。</p>
            </div>
        </div>
    );
};

export default LegacyGifts;