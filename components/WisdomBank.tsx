import React, { useState } from 'react';
import { WisdomCategory, WisdomEntry } from '../types';
import { BrainIcon, PlusCircleIcon } from './common/Icon';
import { useLocalStorage } from '../hooks/useLocalStorage';

const initialWisdomEntries: WisdomEntry[] = [
    { id: 1, category: WisdomCategory.Career, question: '對於剛踏入職場的年輕人，您有什麼建議？', answer: '保持好奇心，永遠不要停止學習。你的第一個老闆不重要，但你的第一個導師很重要。' },
    { id: 2, category: WisdomCategory.Love, question: '您認為維持長久婚姻的秘訣是什麼？', answer: '溝通、尊重，還有永不間斷的幽默感。記得，愛是動詞，需要每天去實踐。' },
    { id: 3, category: WisdomCategory.Adversity, question: '當您面對人生低谷時，是什麼支撐您走過來的？', answer: '家人的支持，以及相信「這一切也將會過去」的信念。專注於你能控制的小事，一步一步來。' },
    { id: 4, category: WisdomCategory.Career, question: '關於「創業」，您最大的心得是什麼？', answer: '解決一個真實存在的問題，而不是追逐熱點。你的團隊是你最重要的資產。' },
];

const WisdomBank: React.FC = () => {
    const [wisdomEntries, setWisdomEntries] = useLocalStorage<WisdomEntry[]>('wisdomEntries', initialWisdomEntries);
    const [activeCategory, setActiveCategory] = useState<WisdomCategory>(WisdomCategory.Career);
    const categories = Object.values(WisdomCategory);

    const handleAddWisdom = () => {
        const newWisdom: WisdomEntry = {
            id: Date.now(),
            category: activeCategory,
            question: '新的問題...',
            answer: '分享您的智慧...'
        };
        setWisdomEntries(prev => [...prev, newWisdom]);
    };

    return (
        <div className="space-y-6">
            <div className="bg-white p-8 rounded-xl shadow-sm">
                 <div className="flex flex-col md:flex-row md:items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold">人生智慧庫</h2>
                        <p className="text-slate-500 mt-1">將您的人生體悟結構化，成為後代子孫可以查詢、學習和傳承的寶貴資產。</p>
                    </div>
                     <button onClick={handleAddWisdom} className="mt-4 md:mt-0 flex items-center justify-center px-5 py-2.5 bg-brand-accent text-white rounded-lg hover:bg-emerald-600 transition">
                        <PlusCircleIcon className="h-5 w-5 mr-2" />
                        分享新智慧
                    </button>
                </div>
            </div>

            <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="w-full md:w-1/4">
                    <div className="bg-white p-4 rounded-xl shadow-sm">
                         <h3 className="text-lg font-bold mb-4 text-brand-dark px-2 flex items-center">
                            <BrainIcon className="w-5 h-5 mr-2"/>
                            智慧分類
                        </h3>
                        <div className="space-y-2">
                        {categories.map(category => (
                            <button 
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition ${activeCategory === category ? 'bg-brand-primary text-white' : 'hover:bg-slate-100 text-slate-700'}`}
                            >
                                {category}
                            </button>
                        ))}
                        </div>
                    </div>
                </div>
                <div className="w-full md:w-3/4">
                    <div className="space-y-4">
                        {wisdomEntries.filter(e => e.category === activeCategory).map(entry => (
                             <div key={entry.id} className="bg-white rounded-xl shadow-sm p-6">
                                <p className="font-semibold text-slate-800 text-lg">{entry.question}</p>
                                <p className="mt-3 text-slate-600 leading-relaxed italic border-l-4 border-brand-secondary pl-4">
                                    "{entry.answer}"
                                </p>
                            </div>
                        ))}
                         {wisdomEntries.filter(e => e.category === activeCategory).length === 0 && (
                            <div className="bg-white rounded-xl shadow-sm p-6 text-center text-slate-500">
                                <p>這個分類還沒有智慧分享喔。</p>
                                <p>點擊「分享新智慧」來新增第一筆紀錄吧！</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WisdomBank;