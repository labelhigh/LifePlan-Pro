import React from 'react';
import { AIAvatarTrainingItem } from '../types';
import { PlusCircleIcon, RobotIcon } from './common/Icon';
import { useLocalStorage } from '../hooks/useLocalStorage';

const initialTrainingData: AIAvatarTrainingItem[] = [
    { id: 1, type: 'text', title: '人生故事摘要', status: 'completed', dateAdded: '2023-10-26' },
    { id: 2, type: 'text', title: '給家人的信件 (3封)', status: 'completed', dateAdded: '2023-10-25' },
    { id: 3, type: 'voice', title: '語音樣本 #1 - 朗讀故事', status: 'completed', dateAdded: '2023-10-27' },
    { id: 4, type: 'voice', title: '語音樣本 #2 - 日常對話', status: 'pending', dateAdded: '2023-10-28' },
];

const AILegacyAvatar: React.FC = () => {
    const [trainingData, setTrainingData] = useLocalStorage<AIAvatarTrainingItem[]>('aiAvatarTrainingData', initialTrainingData);
    
    const trainingProgress = trainingData.length > 0 ? (trainingData.filter(d => d.status === 'completed').length / trainingData.length) * 100 : 0;

    const handleAddText = () => {
        const newTextItem: AIAvatarTrainingItem = {
            id: Date.now(),
            type: 'text',
            title: '新增的文字紀錄',
            status: 'pending',
            dateAdded: new Date().toISOString().split('T')[0],
        };
        setTrainingData(prev => [...prev, newTextItem]);
    };
    
    const handleAddVoice = () => {
        const newVoiceItem: AIAvatarTrainingItem = {
            id: Date.now(),
            type: 'voice',
            title: `語音樣本 #${trainingData.filter(i => i.type === 'voice').length + 1}`,
            status: 'pending',
            dateAdded: new Date().toISOString().split('T')[0],
        };
        setTrainingData(prev => [...prev, newVoiceItem]);
    };

    return (
        <div className="space-y-6">
            <div className="bg-white p-8 rounded-xl shadow-sm text-center">
                 <div className="mx-auto bg-brand-light w-16 h-16 rounded-full flex items-center justify-center">
                    <RobotIcon className="w-9 h-9 text-brand-primary" />
                </div>
                <h2 className="text-3xl font-bold text-slate-800 mt-4">AI 數位化身</h2>
                <p className="text-slate-500 mt-2 max-w-2xl mx-auto">這不只是預錄訊息。透過收集您的文字與聲音，我們將為您訓練一個個人化的 AI 模型，讓家人在未來能與您的「數位化身」進行溫馨的互動，重溫您的故事與智慧。</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm">
                    <h3 className="text-xl font-bold mb-4 text-brand-dark">訓練資料庫</h3>
                    <p className="text-sm text-slate-500 mb-4">您提供的資料越多，AI 化身就越能準確地反映您的語氣和個性。</p>
                    <ul className="space-y-3">
                        {trainingData.map(item => (
                            <li key={item.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                                <div className="flex items-center">
                                    <span className="text-xl mr-3">{item.type === 'text' ? '📝' : '🎤'}</span>
                                    <div>
                                        <p className="font-semibold text-slate-800">{item.title}</p>
                                        <p className="text-xs text-slate-500">新增於 {item.dateAdded}</p>
                                    </div>
                                </div>
                                <span className={`text-xs font-semibold py-1 px-2 rounded-full ${item.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                    {item.status === 'completed' ? '已完成' : '待處理'}
                                </span>
                            </li>
                        ))}
                    </ul>
                     <div className="mt-6 flex space-x-4">
                        <button onClick={handleAddText} className="flex-1 flex items-center justify-center py-2.5 bg-brand-accent text-white rounded-lg hover:bg-emerald-600 transition">
                            <PlusCircleIcon className="h-5 w-5 mr-2" />
                            新增文字紀錄
                        </button>
                        <button onClick={handleAddVoice} className="flex-1 flex items-center justify-center py-2.5 bg-brand-secondary text-white rounded-lg hover:bg-sky-500 transition">
                             <PlusCircleIcon className="h-5 w-5 mr-2" />
                            錄製新的聲音樣本
                        </button>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm flex flex-col items-center justify-center text-center">
                    <h3 className="text-xl font-bold mb-4 text-brand-dark">模型訓練進度</h3>
                    <div className="relative w-32 h-32">
                        <svg className="w-full h-full" viewBox="0 0 36 36">
                            <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#e5e7eb" strokeWidth="3"></path>
                            <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#1e40af" strokeWidth="3" strokeDasharray={`${trainingProgress}, 100`}></path>
                        </svg>
                         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                            <span className="text-2xl font-bold text-brand-primary">{Math.round(trainingProgress)}%</span>
                        </div>
                    </div>
                    <p className="mt-4 text-slate-600">模型將在您完成所有待辦項目後自動進行最終訓練。</p>
                </div>
            </div>
             <div className="bg-blue-50 border-l-4 border-brand-secondary text-brand-dark p-4 rounded-r-lg" role="alert">
                <p className="font-bold">隱私與尊重</p>
                <p className="text-sm">AI 化身僅能使用您明確提供的資料進行互動，無法創造新內容。所有資料皆經過加密，且僅有您授權的家人可以存取此功能。</p>
            </div>
        </div>
    );
};

export default AILegacyAvatar;