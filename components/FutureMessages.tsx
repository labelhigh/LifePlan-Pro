import React from 'react';
import { FutureMessage } from '../types';
import { ClockIcon, PlusCircleIcon } from './common/Icon';
import { useLocalStorage } from '../hooks/useLocalStorage';

const initialMessages: FutureMessage[] = [
    { 
        id: 1, 
        recipient: 'Sophia Chen (女兒)', 
        trigger: { type: 'event', value: '她大學畢業時' }, 
        messagePreview: '親愛的 Sophia，恭喜妳畢業了！我為妳感到無比驕傲...' 
    },
    { 
        id: 2, 
        recipient: 'David Chen (兒子)', 
        trigger: { type: 'event', value: '人類成功登陸火星時' }, 
        messagePreview: '兒子，看到這封信時，代表人類又完成了一項創舉。我一直夢想著這一天...' 
    },
    { 
        id: 3, 
        recipient: 'Emily Chen (配偶)', 
        trigger: { type: 'date', value: '2030年 結婚紀念日' }, 
        messagePreview: '我親愛的 Emily，即使我已不在，我對妳的愛也從未離開。回想起我們...' 
    },
];

const FutureMessages: React.FC = () => {
    const [messages, setMessages] = useLocalStorage<FutureMessage[]>('futureMessages', initialMessages);

    const handleAddMessage = () => {
        const newMessage: FutureMessage = {
            id: Date.now(),
            recipient: '新收件人',
            trigger: { type: 'date', value: '未來的某一天' },
            messagePreview: '新的訊息預覽...',
        };
        setMessages(prev => [...prev, newMessage]);
    };
    
    return (
        <div className="space-y-6">
            <div className="bg-white p-8 rounded-xl shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold">未來訊息</h2>
                        <p className="text-slate-500 mt-1">設定在未來特定時刻或事件發生時，自動發送給摯愛的訊息。</p>
                    </div>
                     <button onClick={handleAddMessage} className="mt-4 md:mt-0 flex items-center justify-center px-5 py-2.5 bg-brand-accent text-white rounded-lg hover:bg-emerald-600 transition">
                        <PlusCircleIcon className="h-5 w-5 mr-2" />
                        撰寫新訊息
                    </button>
                </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm">
                <div className="p-6">
                    <h3 className="text-xl font-bold text-brand-dark flex items-center">
                        <ClockIcon className="w-6 h-6 mr-2" />
                        已排程的訊息
                    </h3>
                </div>
                 <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-200">
                        <thead className="bg-slate-50">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">收件人</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">觸發條件</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">訊息預覽</th>
                            <th scope="col" className="relative px-6 py-3"><span className="sr-only">編輯</span></th>
                        </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-200">
                        {messages.map((msg) => (
                            <tr key={msg.id}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-slate-900">{msg.recipient}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full ${msg.trigger.type === 'event' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'}`}>
                                        {msg.trigger.type === 'event' ? '事件觸發' : '日期觸發'}
                                    </span>
                                    <p className="text-sm text-slate-500 mt-1">{msg.trigger.value}</p>
                                </td>
                                <td className="px-6 py-4">
                                    <p className="text-sm text-slate-600 italic max-w-xs truncate">"{msg.messagePreview}"</p>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <a href="#" className="text-brand-primary hover:text-brand-dark">管理</a>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default FutureMessages;