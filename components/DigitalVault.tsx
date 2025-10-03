import React, { useRef } from 'react';
import { VaultCategory, VaultItem } from '../types';
import { LockClosedIcon, PlusCircleIcon } from './common/Icon';
import { useLocalStorage } from '../hooks/useLocalStorage';

const getCategoryStyle = (category: VaultCategory) => {
    switch (category) {
        case VaultCategory.Finance: return { icon: '💰', color: 'bg-green-100 text-green-800' };
        case VaultCategory.Social: return { icon: '📱', color: 'bg-blue-100 text-blue-800' };
        case VaultCategory.Documents: return { icon: '📄', color: 'bg-indigo-100 text-indigo-800' };
        case VaultCategory.Personal: return { icon: '❤️', color: 'bg-pink-100 text-pink-800' };
        default: return { icon: '⭐', color: 'bg-slate-100 text-slate-800' };
    }
}

const categoryLabels: Record<VaultCategory, string> = {
    [VaultCategory.Finance]: '財務',
    [VaultCategory.Social]: '社交媒體',
    [VaultCategory.Documents]: '重要文件',
    [VaultCategory.Personal]: '個人',
};


const initialVaultItems: VaultItem[] = [
    { id: 1, category: VaultCategory.Finance, name: '主要支票帳戶', icon: () => <></> },
    { id: 2, category: VaultCategory.Finance, name: '投資組合', icon: () => <></> },
    { id: 3, category: VaultCategory.Social, name: 'Facebook 帳號', icon: () => <></> },
    { id: 4, category: VaultCategory.Social, name: '電子郵件 (Gmail)', icon: () => <></> },
    { id: 5, category: VaultCategory.Documents, name: '房產契約掃描檔', icon: () => <></> },
    { id: 6, category: VaultCategory.Documents, name: '人壽保險單', icon: () => <></> },
    { id: 7, category: VaultCategory.Personal, name: '家庭照片備份', icon: () => <></> },
];

const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

const DigitalVault: React.FC = () => {
    const [vaultItems, setVaultItems] = useLocalStorage<VaultItem[]>('vaultItems', initialVaultItems);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleAddItem = () => {
        const newItem: VaultItem = {
            id: Date.now(),
            category: VaultCategory.Personal,
            name: '新增的個人項目',
            icon: () => <></>,
        };
        setVaultItems(prevItems => [...prevItems, newItem]);
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const newDocument: VaultItem = {
                id: Date.now(),
                category: VaultCategory.Documents,
                name: file.name,
                icon: () => <></>,
                fileName: file.name,
                fileSize: file.size,
            };
            setVaultItems(prevItems => [...prevItems, newDocument]);
        }
        if (event.target) {
            event.target.value = '';
        }
    };


    return (
        <div className="space-y-6">
            <div className="bg-white p-8 rounded-xl shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold">數位保險庫</h2>
                        <p className="text-slate-500 mt-1">一個安全存放您最重要數位資產與文件的地方。</p>
                    </div>
                    <div className="flex items-center gap-2 mt-4 md:mt-0">
                        <button onClick={handleUploadClick} className="flex items-center justify-center px-5 py-2.5 bg-brand-secondary text-white rounded-lg hover:bg-sky-500 transition">
                            <PlusCircleIcon className="h-5 w-5 mr-2" />
                            上傳文件
                        </button>
                        <button onClick={handleAddItem} className="flex items-center justify-center px-5 py-2.5 bg-brand-accent text-white rounded-lg hover:bg-emerald-600 transition">
                            <PlusCircleIcon className="h-5 w-5 mr-2" />
                            新增項目
                        </button>
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            className="hidden"
                            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                        />
                    </div>
                </div>
            </div>

            <div className="bg-blue-50 border-l-4 border-brand-secondary text-brand-dark p-4 rounded-r-lg" role="alert">
                <div className="flex">
                    <div className="py-1">
                        <LockClosedIcon className="h-6 w-6 text-brand-primary mr-4" />
                    </div>
                    <div>
                        <p className="font-bold">零知識加密保護</p>
                        <p className="text-sm">您的主密碼是唯一的金鑰。我們無法存取或恢復您的資料，以確保您的完全隱私。請妥善保管您的密碼。</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {vaultItems.map(item => {
                    const style = getCategoryStyle(item.category);
                    return (
                        <div key={item.id} className="bg-white rounded-xl shadow-sm p-5 flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                           <div>
                             <span className={`text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full ${style.color}`}>
                                {categoryLabels[item.category]}
                            </span>
                            <p className="text-lg font-semibold text-slate-800 mt-3 break-words">{item.name}</p>
                            
                            {item.category === VaultCategory.Documents && item.fileName && (
                                <div className="mt-3 text-sm text-slate-600 border-t border-slate-200 pt-3 space-y-1">
                                    <p className="flex items-center">
                                        <span className="font-semibold w-14 shrink-0">檔案:</span>
                                        <span className="truncate" title={item.fileName}>{item.fileName}</span>
                                    </p>
                                    {item.fileSize !== undefined && (
                                        <p className="flex items-center">
                                            <span className="font-semibold w-14 shrink-0">大小:</span>
                                            <span>{formatFileSize(item.fileSize)}</span>
                                        </p>
                                    )}
                                </div>
                            )}

                           </div>
                           <div className="flex justify-between items-center mt-4">
                             <div className="text-5xl">{style.icon}</div>
                             <button className="text-sm font-medium text-brand-primary hover:underline">管理</button>
                           </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default DigitalVault;