import React, { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { WillData, Beneficiary, Asset } from '../types';
import { PlusCircleIcon, TrashIcon } from './common/Icon';

const steps = ["受益人", "資產", "執行人", "監護人", "最終檢視"];

const initialWillData: WillData = {
  beneficiaries: [
    { id: 1, name: 'Emily Chen (配偶)', allocation: '50% 的房產' },
    { id: 2, name: 'David Chen (兒子)', allocation: '25% 的房產' },
    { id: 3, name: 'Sophia Chen (女兒)', allocation: '25% 的房產' },
  ],
  assets: [
    { id: 1, name: '信義區住宅', value: '約 2000 萬' },
    { id: 2, name: '先鋒 VTI ETF', value: '約 500 萬' },
  ],
  executor: 'David Chen (兒子)',
  guardian: 'Emily Chen (配偶)',
};

const MyWishes: React.FC = () => {
    const [currentStep, setCurrentStep] = useLocalStorage('myWishesStep', 0);
    const [willData, setWillData] = useLocalStorage<WillData>('willData', initialWillData);
    const [isEditing, setIsEditing] = useState(false);

    const nextStep = () => {
        setIsEditing(false);
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        }
    };

    const prevStep = () => {
        setIsEditing(false);
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleBeneficiaryChange = (id: number, field: 'name' | 'allocation', value: string) => {
        setWillData(prev => ({
            ...prev,
            beneficiaries: prev.beneficiaries.map(b => b.id === id ? { ...b, [field]: value } : b)
        }));
    };

    const addBeneficiary = () => {
        const newBeneficiary: Beneficiary = { id: Date.now(), name: '', allocation: '' };
        setWillData(prev => ({ ...prev, beneficiaries: [...prev.beneficiaries, newBeneficiary] }));
    };

    const removeBeneficiary = (id: number) => {
        setWillData(prev => ({ ...prev, beneficiaries: prev.beneficiaries.filter(b => b.id !== id) }));
    };

    const handleAssetChange = (id: number, field: 'name' | 'value', value: string) => {
        setWillData(prev => ({
            ...prev,
            assets: prev.assets.map(a => a.id === id ? { ...a, [field]: value } : a)
        }));
    };

    const addAsset = () => {
        const newAsset: Asset = { id: Date.now(), name: '', value: '' };
        setWillData(prev => ({ ...prev, assets: [...prev.assets, newAsset] }));
    };

    const removeAsset = (id: number) => {
        setWillData(prev => ({ ...prev, assets: prev.assets.filter(a => a.id !== id) }));
    };
    
    const handleFieldChange = (field: 'executor' | 'guardian', value: string) => {
        setWillData(prev => ({ ...prev, [field]: value }));
    };


    const renderStepContent = () => {
        switch (currentStep) {
            case 0: // Beneficiaries
                return isEditing ? (
                    <div className="space-y-4">
                        {willData.beneficiaries.map(b => (
                            <div key={b.id} className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                                <input type="text" value={b.name} onChange={e => handleBeneficiaryChange(b.id, 'name', e.target.value)} placeholder="姓名" className="md:col-span-2 form-input" />
                                <input type="text" value={b.allocation} onChange={e => handleBeneficiaryChange(b.id, 'allocation', e.target.value)} placeholder="分配內容" className="md:col-span-2 form-input" />
                                <button onClick={() => removeBeneficiary(b.id)} className="text-red-500 hover:text-red-700 justify-self-end p-2"><TrashIcon className="w-5 h-5"/></button>
                            </div>
                        ))}
                        <button onClick={addBeneficiary} className="flex items-center text-sm font-medium text-brand-primary mt-2"><PlusCircleIcon className="w-5 h-5 mr-1"/>新增受益人</button>
                    </div>
                ) : (
                    <ul className="list-disc list-inside space-y-2">
                        {willData.beneficiaries.map(b => <li key={b.id}><span className="font-semibold">{b.name}:</span> {b.allocation}</li>)}
                    </ul>
                );
            case 1: // Assets
                return isEditing ? (
                    <div className="space-y-4">
                        {willData.assets.map(a => (
                             <div key={a.id} className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                                <input type="text" value={a.name} onChange={e => handleAssetChange(a.id, 'name', e.target.value)} placeholder="資產名稱" className="md:col-span-2 form-input" />
                                <input type="text" value={a.value} onChange={e => handleAssetChange(a.id, 'value', e.target.value)} placeholder="價值或描述" className="md:col-span-2 form-input" />
                                <button onClick={() => removeAsset(a.id)} className="text-red-500 hover:text-red-700 justify-self-end p-2"><TrashIcon className="w-5 h-5"/></button>
                            </div>
                        ))}
                        <button onClick={addAsset} className="flex items-center text-sm font-medium text-brand-primary mt-2"><PlusCircleIcon className="w-5 h-5 mr-1"/>新增資產</button>
                    </div>
                ) : (
                     <ul className="list-disc list-inside space-y-2">
                        {willData.assets.map(a => <li key={a.id}><span className="font-semibold">{a.name}:</span> {a.value}</li>)}
                    </ul>
                );
            case 2: // Executor
                return isEditing ? (
                    <div>
                        <label className="block text-sm font-medium text-slate-700">遺囑執行人</label>
                        <input type="text" value={willData.executor} onChange={e => handleFieldChange('executor', e.target.value)} className="mt-1 form-input w-full md:w-1/2" />
                    </div>
                ) : <p><span className="font-semibold">遺囑執行人:</span> {willData.executor}</p>;
            case 3: // Guardian
                return isEditing ? (
                    <div>
                        <label className="block text-sm font-medium text-slate-700">未成年子女監護人</label>
                        <input type="text" value={willData.guardian} onChange={e => handleFieldChange('guardian', e.target.value)} className="mt-1 form-input w-full md:w-1/2" />
                    </div>
                ) : <p><span className="font-semibold">未成年子女監護人:</span> {willData.guardian}</p>;
            case 4: // Final Review
                 return (
                    <div className="space-y-6">
                        <div>
                            <h4 className="text-lg font-semibold text-brand-dark border-b pb-2 mb-2">受益人</h4>
                            <ul className="list-disc list-inside space-y-1">
                                {willData.beneficiaries.map(b => <li key={b.id}><span className="font-semibold">{b.name}:</span> {b.allocation}</li>)}
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold text-brand-dark border-b pb-2 mb-2">資產</h4>
                             <ul className="list-disc list-inside space-y-1">
                                {willData.assets.map(a => <li key={a.id}><span className="font-semibold">{a.name}:</span> {a.value}</li>)}
                            </ul>
                        </div>
                        <div>
                             <p><span className="font-semibold">遺囑執行人:</span> {willData.executor}</p>
                             <p><span className="font-semibold">未成年子女監護人:</span> {willData.guardian}</p>
                        </div>
                        <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-800 p-4 rounded-r-lg mt-4" role="alert">
                            <p className="font-bold">提醒</p>
                            <p>這是一份草稿。若要使其具備法律效力，請諮詢律師並完成正式簽署。</p>
                        </div>
                    </div>
                );
            default: return null;
        }
    };
    

    return (
        <div className="bg-white p-8 rounded-xl shadow-sm">
            <h2 className="text-2xl font-bold mb-2">我的意願書</h2>
            <p className="text-slate-500 mb-8">請遵循引導式流程來建立您的遺囑草稿。所有變更都會自動儲存。</p>
            
            <div className="mb-8">
                <ol className="flex items-center w-full">
                    {steps.map((step, index) => (
                        <li key={step} className={`flex w-full items-center ${index < steps.length - 1 ? "after:content-[''] after:w-full after:h-1 after:border-b after:border-slate-200 after:border-4 after:inline-block" : ""}`}>
                            <span className={`flex items-center justify-center w-10 h-10 rounded-full shrink-0 ${index <= currentStep ? 'bg-brand-primary text-white' : 'bg-slate-100 text-slate-500'}`}>
                                {index < currentStep ? (
                                  <svg className="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 12">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 5.917 5.724 10.5 15 1.5"/>
                                  </svg>
                                ) : (index + 1)}
                            </span>
                             <span className={`absolute mt-16 text-sm font-medium ${index <= currentStep ? 'text-brand-primary' : 'text-slate-500'}`}>{step}</span>
                        </li>
                    ))}
                </ol>
            </div>
            
            <style>{`
                .form-input {
                    display: block;
                    width: 100%;
                    padding: 0.5rem 0.75rem;
                    font-size: 0.875rem;
                    line-height: 1.25rem;
                    color: #334155;
                    background-color: #f8fafc;
                    border: 1px solid #e2e8f0;
                    border-radius: 0.375rem;
                    transition: border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
                }
                .form-input:focus {
                    outline: 2px solid transparent;
                    outline-offset: 2px;
                    border-color: #38bdf8;
                    box-shadow: 0 0 0 2px rgba(56, 189, 248, 0.4);
                }
            `}</style>


            <div className="mt-16 bg-slate-50 p-6 rounded-lg min-h-[300px]">
                 <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-semibold">{`步驟 ${currentStep + 1}: ${steps[currentStep]}`}</h3>
                    {currentStep < steps.length - 1 && (
                        isEditing ? (
                            <button onClick={() => setIsEditing(false)} className="px-4 py-2 text-sm bg-brand-accent text-white rounded-lg hover:bg-emerald-600 transition">儲存</button>
                        ) : (
                            <button onClick={() => setIsEditing(true)} className="px-4 py-2 text-sm bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition">編輯</button>
                        )
                    )}
                </div>
                <div className="text-slate-700">
                    {renderStepContent()}
                </div>
            </div>

            <div className="mt-8 flex justify-between">
                <button 
                    onClick={prevStep} 
                    disabled={currentStep === 0}
                    className="px-6 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed transition">
                    上一步
                </button>
                <button 
                    onClick={nextStep} 
                    className="px-6 py-2 bg-brand-primary text-white rounded-lg hover:bg-brand-dark disabled:bg-blue-300 disabled:cursor-not-allowed transition">
                    {currentStep === steps.length - 1 ? '完成' : '下一步'}
                </button>
            </div>
        </div>
    );
};

export default MyWishes;