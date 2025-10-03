import React from 'react';
import { LifeStoryEvent } from '../types';
import { PlusCircleIcon } from './common/Icon';
import { useLocalStorage } from '../hooks/useLocalStorage';

const initialEvents: LifeStoryEvent[] = [
    { id: 1, year: '1970', title: '出生於台北', description: '我的人生旅程始於一個充滿愛的小家庭。我還記得那熙熙攘攘的街道和我母親拿手菜的香氣。' },
    { id: 2, year: '1992', title: '大學畢業', description: '取得了工程學位。那天對我的父母來說是個驕傲的日子，也是我職業生涯的開端。', imageUrl: 'https://picsum.photos/id/10/400/200' },
    { id: 3, year: '1995', title: '與摯友結婚', description: '這是我一生中最快樂的一天。我們承諾共創未來，這個承諾我們至今依然信守。' },
    { id: 4, year: '1998', title: '長子出生', description: '第一次抱著大衛時，我的世界徹底改變了。我明白了什麼是無條件的愛。', imageUrl: 'https://picsum.photos/id/1015/400/200' },
    { id: 5, year: '2015', title: '創立自己的公司', description: '憑著一股信念，我創辦了自己的事業。過程充滿挑戰，但也非常有成就感。' },
];

const LifeStory: React.FC = () => {
    const [events, setEvents] = useLocalStorage<LifeStoryEvent[]>('lifeStoryEvents', initialEvents);
    
    const handleAddMemory = () => {
        const newEvent: LifeStoryEvent = {
            id: Date.now(),
            year: new Date().getFullYear().toString(),
            title: '一個新的回憶',
            description: '在這裡寫下這個珍貴時刻的細節...'
        };
        setEvents(prev => [...prev, newEvent]);
    };

    return (
        <div className="space-y-6">
            <div className="bg-white p-8 rounded-xl shadow-sm">
                 <div className="flex flex-col md:flex-row md:items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold">我的人生故事</h2>
                        <p className="text-slate-500 mt-1">為您的摯愛記錄下您的回憶、故事與訊息。</p>
                    </div>
                     <button onClick={handleAddMemory} className="mt-4 md:mt-0 flex items-center justify-center px-5 py-2.5 bg-brand-accent text-white rounded-lg hover:bg-emerald-600 transition">
                        <PlusCircleIcon className="h-5 w-5 mr-2" />
                        新增回憶
                    </button>
                </div>
            </div>

            <div className="relative border-l-2 border-slate-200 ml-4 pl-8 py-4">
                {events.map((event, index) => (
                    <div key={event.id} className="mb-10">
                        <div className="absolute -left-4 top-1 w-7 h-7 bg-brand-primary rounded-full border-4 border-white flex items-center justify-center text-white font-bold text-xs">
                           {index + 1}
                        </div>
                        <div className="bg-white rounded-xl shadow-sm p-6">
                            <time className="mb-1 text-sm font-normal leading-none text-brand-primary">{event.year}</time>
                            <h3 className="text-xl font-semibold text-gray-900">{event.title}</h3>
                            <p className="my-2 text-base font-normal text-gray-600">{event.description}</p>
                            {event.imageUrl && <img src={event.imageUrl} alt={event.title} className="mt-3 rounded-lg" />}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default LifeStory;