import React from 'react';
import { HeartIcon } from './common/Icon';

const MedicalDecisions: React.FC = () => {
    return (
        <div className="space-y-6">
            <div className="bg-white p-8 rounded-xl shadow-sm">
                <div className="flex items-center mb-4">
                    <div className="bg-red-100 p-3 rounded-full mr-4">
                        <HeartIcon className="h-7 w-7 text-red-600" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold">預立醫療指示</h2>
                        <p className="text-slate-500">在此指明當您無法溝通時，您所期望的醫療方式。</p>
                    </div>
                </div>
                <div className="space-y-4 text-slate-700">
                    <p>預立醫療指示是一份法律文件，僅在您因疾病或重傷而喪失溝通能力時生效。它能幫助他人了解您期望獲得的醫療照護類型。</p>
                    <button className="inline-block mt-4 px-6 py-2 bg-brand-primary text-white rounded-lg hover:bg-brand-dark transition">
                        建立您的預立醫療指示
                    </button>
                </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm">
                 <div className="flex items-center mb-4">
                    <div className="bg-sky-100 p-3 rounded-full mr-4">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7 text-sky-600">
                           <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                        </svg>
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold">醫療委任代理人</h2>
                        <p className="text-slate-500">指定一位您信任的人，在您無法做決定時代替您做出醫療決策。</p>
                    </div>
                </div>
                <div className="space-y-4 text-slate-700">
                    <p>醫療委任代理人（或稱醫療授權書）是您選擇的健康照護代理人。當您無法為自己做決定時，此人將有權為您做出醫療決策。</p>
                     <button className="inline-block mt-4 px-6 py-2 bg-brand-primary text-white rounded-lg hover:bg-brand-dark transition">
                        指定您的代理人
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MedicalDecisions;