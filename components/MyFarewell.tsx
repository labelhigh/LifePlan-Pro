import React from 'react';
import { FarewellPlan } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';

const initialFarewellPlan: FarewellPlan = {
    ceremonyPreference: '火化',
    music: ['Amazing Grace', 'My Way - Frank Sinatra'],
    speakers: ['David Chen (兒子)', 'Michael Lee (摯友)'],
    obituaryDraft: '陳先生是一位充滿愛心的丈夫、父親和朋友。他以其智慧、幽默感和善良而聞名。他將被深深地懷念...'
};

const MyFarewell: React.FC = () => {
    const [farewellPlan, setFarewellPlan] = useLocalStorage<FarewellPlan>('farewellPlan', initialFarewellPlan);

    const cycleCeremonyPreference = () => {
        const options: FarewellPlan['ceremonyPreference'][] = ['火化', '土葬', '海葬', '未決定'];
        const currentIndex = options.indexOf(farewellPlan.ceremonyPreference);
        const nextIndex = (currentIndex + 1) % options.length;
        setFarewellPlan(prev => ({...prev, ceremonyPreference: options[nextIndex]}));
    };

    return (
        <div className="space-y-6">
            <div className="bg-white p-8 rounded-xl shadow-sm text-center">
                <h2 className="text-3xl font-bold text-slate-800">我的告別儀式</h2>
                <p className="text-slate-500 mt-2 max-w-2xl mx-auto">規劃您希望被紀念的方式，將您的意願清晰地傳達給您的摯愛，減輕他們在困難時期的負擔。</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Ceremony Preferences */}
                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <h3 className="text-xl font-bold mb-4 text-brand-dark">儀式偏好</h3>
                    <div className="space-y-3">
                        <div className="flex justify-between items-center">
                            <span className="text-slate-600 font-medium">儀式類型：</span>
                            <span className="font-semibold text-slate-800">{farewellPlan.ceremonyPreference}</span>
                        </div>
                    </div>
                    <button onClick={cycleCeremonyPreference} className="mt-6 text-sm font-medium py-2 px-4 w-full bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition">編輯偏好</button>
                </div>

                {/* Service Details */}
                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <h3 className="text-xl font-bold mb-4 text-brand-dark">流程細節</h3>
                    <div className="space-y-3">
                        <div >
                            <span className="text-slate-600 font-medium">致詞人：</span>
                            <ul className="list-disc list-inside mt-1">
                                {farewellPlan.speakers.map(s => <li key={s} className="text-slate-800">{s}</li>)}
                            </ul>
                        </div>
                         <div className="pt-2">
                            <span className="text-slate-600 font-medium">選播音樂：</span>
                             <ul className="list-disc list-inside mt-1">
                                {farewellPlan.music.map(m => <li key={m} className="text-slate-800">{m}</li>)}
                            </ul>
                        </div>
                    </div>
                    <button className="mt-6 text-sm font-medium py-2 px-4 w-full bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition">編輯細節</button>
                </div>
            </div>

            {/* Obituary Draft */}
            <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-xl font-bold mb-4 text-brand-dark">訃聞草稿</h3>
                <div className="bg-slate-50 p-4 rounded-lg">
                    <p className="text-slate-700 italic leading-relaxed whitespace-pre-wrap">{farewellPlan.obituaryDraft}</p>
                </div>
                <button className="mt-6 text-sm font-medium py-2 px-4 w-full bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition">編輯訃聞</button>
            </div>
        </div>
    );
};

export default MyFarewell;