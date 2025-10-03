import React from 'react';
import { ServiceProvider } from '../types';
import { BriefcaseIcon } from './common/Icon';

const providers: ServiceProvider[] = [
  { id: 1, name: '王大明律師事務所', service: '律師', description: '專精於遺產規劃與信託管理，提供專業法律諮詢。', imageUrl: 'https://picsum.photos/id/1025/100/100' },
  { id: 2, name: '誠信會計師事務所', service: '會計師', description: '協助處理遺產稅申報及複雜的財務結算事宜。', imageUrl: 'https://picsum.photos/id/1028/100/100' },
  { id: 3, name: '溫暖整理顧問', service: '遺產整理師', description: '以尊重和同理心協助家庭整理逝者的遺物。', imageUrl: 'https://picsum.photos/id/1040/100/100' },
  { id: 4, name: '心靈港灣諮商中心', service: '悲傷輔導師', description: '提供個人與家庭悲傷輔導，陪伴走過哀傷的旅程。', imageUrl: 'https://picsum.photos/id/1054/100/100' },
];

const ServicesMarketplace: React.FC = () => {
    return (
        <div className="space-y-6">
            <div className="bg-white p-8 rounded-xl shadow-sm text-center">
                 <div className="mx-auto bg-brand-light w-16 h-16 rounded-full flex items-center justify-center">
                    <BriefcaseIcon className="w-9 h-9 text-brand-primary" />
                </div>
                <h2 className="text-3xl font-bold text-slate-800 mt-4">專業服務市集</h2>
                <p className="text-slate-500 mt-2 max-w-2xl mx-auto">在您家人最需要的時候，提供一個連結真實世界專業服務的執行中樞。我們已為您嚴格審核所有供應商，確保服務品質。</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {providers.map(provider => (
                    <div key={provider.id} className="bg-white p-6 rounded-xl shadow-sm flex items-start space-x-5 hover:shadow-lg transition-shadow duration-300">
                        <img src={provider.imageUrl} alt={provider.name} className="w-20 h-20 rounded-full object-cover"/>
                        <div className="flex-1">
                             <span className="text-xs font-semibold inline-block py-1 px-3 uppercase rounded-full bg-brand-light text-brand-primary">
                                {provider.service}
                            </span>
                            <h3 className="mt-2 text-xl font-bold text-slate-800">{provider.name}</h3>
                            <p className="text-slate-500 mt-1 text-sm">{provider.description}</p>
                            <button className="mt-4 text-sm font-medium py-2 px-4 w-full bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition">
                                查看詳情並聯繫
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-800 p-4 rounded-r-lg" role="alert">
                <p className="font-bold">免責聲明</p>
                <p className="text-sm">LifePlan Pro 作為平台，僅提供經審核的第三方服務供應商資訊。所有服務的最終協議與執行將由您或您的家人與服務供應商直接簽訂。</p>
            </div>
        </div>
    );
};

export default ServicesMarketplace;
