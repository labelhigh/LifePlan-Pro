import React from 'react';
import { FinancialAsset, FinancialAssetType } from '../types';
import { PlusCircleIcon } from './common/Icon';
import { useLocalStorage } from '../hooks/useLocalStorage';

const initialFinancialAssets: FinancialAsset[] = [
  { id: 1, type: FinancialAssetType.BankAccount, name: '富國銀行支票帳戶', institution: '富國銀行', beneficiary: 'Emily Chen' },
  { id: 2, type: FinancialAssetType.Investment, name: '先鋒 VTI ETF', institution: '先鋒集團', beneficiary: 'David Chen' },
  { id: 3, type: FinancialAssetType.Insurance, name: '國泰人壽保單 #12345', institution: '國泰人壽', beneficiary: 'Emily Chen' },
  { id: 4, type: FinancialAssetType.RealEstate, name: '信義區住宅', institution: '房產權狀', beneficiary: 'Emily & David Chen' },
  { id: 5, type: FinancialAssetType.BankAccount, name: '玉山銀行儲蓄帳戶', institution: '玉山銀行', beneficiary: 'Sophia Chen' },
];

const getAssetIcon = (type: FinancialAssetType) => {
    switch(type) {
        case FinancialAssetType.BankAccount: return '🏦';
        case FinancialAssetType.Investment: return '📈';
        case FinancialAssetType.Insurance: return '🛡️';
        case FinancialAssetType.RealEstate: return '🏠';
        default: return '💰';
    }
}

const FinancialDashboard: React.FC = () => {
  const [financialAssets, setFinancialAssets] = useLocalStorage<FinancialAsset[]>('financialAssets', initialFinancialAssets);

  const handleAddAsset = () => {
    const newAsset: FinancialAsset = {
        id: Date.now(),
        type: FinancialAssetType.Investment,
        name: '新增的投資項目',
        institution: '證券公司',
        beneficiary: '未指定',
    };
    setFinancialAssets(prev => [...prev, newAsset]);
  };

  const assetsByType = financialAssets.reduce((acc, asset) => {
    if (!acc[asset.type]) {
      acc[asset.type] = [];
    }
    acc[asset.type].push(asset);
    return acc;
  }, {} as Record<FinancialAssetType, FinancialAsset[]>);

  return (
    <div className="space-y-6">
      <div className="bg-white p-8 rounded-xl shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">財務儀表板</h2>
            <p className="text-slate-500 mt-1">集中管理您的所有金融資產與傳承計畫。</p>
          </div>
          <button onClick={handleAddAsset} className="mt-4 md:mt-0 flex items-center justify-center px-5 py-2.5 bg-brand-accent text-white rounded-lg hover:bg-emerald-600 transition">
            <PlusCircleIcon className="h-5 w-5 mr-2" />
            新增資產
          </button>
        </div>
      </div>

      <div className="space-y-8">
        {Object.entries(assetsByType).map(([type, assets]) => (
          <div key={type} className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-xl font-bold flex items-center mb-4">
              <span className="text-2xl mr-3">{getAssetIcon(type as FinancialAssetType)}</span>
              {type}
            </h3>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">資產名稱</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">機構</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">受益人</th>
                    <th scope="col" className="relative px-6 py-3">
                      <span className="sr-only">編輯</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {assets.map((asset) => (
                    <tr key={asset.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{asset.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{asset.institution}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{asset.beneficiary}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <a href="#" className="text-brand-primary hover:text-brand-dark">管理</a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FinancialDashboard;