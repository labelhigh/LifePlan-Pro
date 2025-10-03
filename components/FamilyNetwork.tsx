import React from 'react';
import { FamilyMember } from '../types';
import { PlusCircleIcon } from './common/Icon';
import { useLocalStorage } from '../hooks/useLocalStorage';

const initialFamilyMembers: FamilyMember[] = [
  { id: 1, name: 'Emily Chen', relationship: '配偶', role: '遺囑執行人', avatarUrl: 'https://picsum.photos/id/1027/100/100' },
  { id: 2, name: 'David Chen', relationship: '兒子', role: '醫療代理人', avatarUrl: 'https://picsum.photos/id/1005/100/100' },
  { id: 3, name: 'Sophia Chen', relationship: '女兒', avatarUrl: 'https://picsum.photos/id/1011/100/100' },
  { id: 4, name: 'Michael Lee', relationship: '律師', role: '法律顧問', avatarUrl: 'https://picsum.photos/id/1025/100/100' },
];

const FamilyNetwork: React.FC = () => {
    const [familyMembers, setFamilyMembers] = useLocalStorage<FamilyMember[]>('familyMembers', initialFamilyMembers);

    const handleAddMember = () => {
        const newMember: FamilyMember = {
            id: Date.now(),
            name: '新成員',
            relationship: '朋友',
            avatarUrl: `https://picsum.photos/id/${Math.floor(Math.random() * 200)}/100/100`,
        };
        setFamilyMembers(prev => [...prev, newMember]);
    };

    return (
         <div className="space-y-6">
            <div className="bg-white p-8 rounded-xl shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold">我的家人網絡</h2>
                        <p className="text-slate-500 mt-1">管理重要聯絡人並指派關鍵角色。</p>
                    </div>
                     <button onClick={handleAddMember} className="mt-4 md:mt-0 flex items-center justify-center px-5 py-2.5 bg-brand-accent text-white rounded-lg hover:bg-emerald-600 transition">
                        <PlusCircleIcon className="h-5 w-5 mr-2" />
                        新增成員
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {familyMembers.map(member => (
                    <div key={member.id} className="bg-white p-6 rounded-xl shadow-sm text-center">
                        <img src={member.avatarUrl} alt={member.name} className="w-24 h-24 mx-auto rounded-full object-cover ring-4 ring-slate-100"/>
                        <h3 className="mt-4 text-xl font-bold text-slate-800">{member.name}</h3>
                        <p className="text-slate-500">{member.relationship}</p>
                        {member.role && (
                            <span className="mt-3 text-xs font-semibold inline-block py-1 px-3 uppercase rounded-full bg-brand-light text-brand-primary">
                                {member.role}
                            </span>
                        )}
                        <div className="mt-4 border-t pt-4 flex space-x-2">
                            <button className="w-full text-sm font-medium py-2 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition">查看詳情</button>
                            <button className="w-full text-sm font-medium py-2 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition">聯絡</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FamilyNetwork;