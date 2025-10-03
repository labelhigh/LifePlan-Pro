import React from 'react';
import { ARMemoryPoint } from '../types';
import { MapPinIcon, PlusCircleIcon } from './common/Icon';
import { useLocalStorage } from '../hooks/useLocalStorage';

const initialMemoryPoints: ARMemoryPoint[] = [
    { id: 1, name: '求婚的公園', location: '大安森林公園', imageUrl: 'https://picsum.photos/id/1018/200/150' },
    { id: 2, name: '我們的老家', location: '永和區', imageUrl: 'https://picsum.photos/id/103/200/150' },
    { id: 3, name: '第一次創業的辦公室', location: '松山區', imageUrl: 'https://picsum.photos/id/119/200/150' },
    { id: 4, name: '最喜歡的海邊', location: '墾丁南灣', imageUrl: 'https://picsum.photos/id/15/200/150' },
];

const ARMemoryLane: React.FC = () => {
    const [memoryPoints, setMemoryPoints] = useLocalStorage<ARMemoryPoint[]>('arMemoryPoints', initialMemoryPoints);

    const handleAddPoint = () => {
        const newPoint: ARMemoryPoint = {
            id: Date.now(),
            name: '新的回憶地點',
            location: '城市, 區域',
            imageUrl: `https://picsum.photos/id/${Math.floor(Math.random() * 200)}/200/150`,
        };
        setMemoryPoints(prev => [...prev, newPoint]);
    };

    return (
        <div className="space-y-6">
            <div className="bg-white p-8 rounded-xl shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold">AR 時光足跡</h2>
                        <p className="text-slate-500 mt-1">在地圖上標記對您有特殊意義的地點，並上傳照片或錄音，為家人留下一場身歷其境的時光朝聖之旅。</p>
                    </div>
                     <button onClick={handleAddPoint} className="mt-4 md:mt-0 flex items-center justify-center px-5 py-2.5 bg-brand-accent text-white rounded-lg hover:bg-emerald-600 transition">
                        <PlusCircleIcon className="h-5 w-5 mr-2" />
                        新增足跡點
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <div className="lg:col-span-3 bg-white p-4 rounded-xl shadow-sm">
                    <h3 className="text-xl font-bold mb-4 text-brand-dark px-2">我的足跡地圖</h3>
                    {/* Map Placeholder */}
                    <div className="aspect-video bg-slate-200 rounded-lg flex items-center justify-center">
                        <p className="text-slate-500">互動式地圖預留位置</p>
                    </div>
                </div>

                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm">
                    <h3 className="text-xl font-bold mb-4 text-brand-dark">足跡點列表</h3>
                    <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                        {memoryPoints.map(point => (
                            <div key={point.id} className="flex items-center p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition">
                                <img src={point.imageUrl} alt={point.name} className="w-20 h-16 object-cover rounded-md" />
                                <div className="ml-4">
                                    <p className="font-semibold text-slate-800">{point.name}</p>
                                    <div className="flex items-center text-sm text-slate-500">
                                        <MapPinIcon className="w-4 h-4 mr-1" />
                                        <span>{point.location}</span>
                                    </div>
                                </div>
                                <button className="ml-auto text-sm font-medium text-brand-primary hover:underline">
                                    編輯
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-800 p-4 rounded-r-lg" role="alert">
                <p className="font-bold">如何體驗？</p>
                <p className="text-sm">在您離世後，家人可以使用 LifePlan Pro 應用程式親身造訪這些地點。透過手機的 AR 功能，您留下的照片和回憶將會疊加在真實的場景上，彷彿時光倒流。</p>
            </div>
        </div>
    );
};

export default ARMemoryLane;