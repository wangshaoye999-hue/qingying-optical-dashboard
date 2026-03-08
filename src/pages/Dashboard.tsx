import { TrendingUp, Users, Eye } from 'lucide-react';

export default function Dashboard() {
  const schools = [
    { name: '第一实验小学', count: 450, percentage: 80 },
    { name: '中心中学', count: 380, percentage: 65 },
    { name: '育才中学', count: 284, percentage: 45 },
    { name: '红星小学', count: 170, percentage: 30 },
  ];

  return (
    <div className="p-6 space-y-8">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">工作台</h1>
        <p className="text-slate-500 mt-1">欢迎回来，今日业务概览</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-500 text-sm font-medium">在册学员</p>
              <h3 className="text-4xl font-bold mt-2 text-slate-900">1,284</h3>
            </div>
            <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
              <Users size={24} />
            </div>
          </div>
          <div className="mt-6 flex items-center gap-1.5 text-emerald-600 text-sm font-medium">
            <TrendingUp size={16} />
            <span>+12.5%</span>
            <span className="text-slate-400 font-normal ml-1">较上月</span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-500 text-sm font-medium">今日检测数量</p>
              <h3 className="text-4xl font-bold mt-2 text-slate-900">58</h3>
            </div>
            <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
              <Eye size={24} />
            </div>
          </div>
          <div className="mt-6 flex items-center gap-1.5 text-emerald-600 text-sm font-medium">
            <TrendingUp size={16} />
            <span>+5.2%</span>
            <span className="text-slate-400 font-normal ml-1">较昨日</span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm sm:col-span-2">
          <h4 className="text-base font-bold text-slate-900 mb-6">各学校学员分布</h4>
          <div className="space-y-5">
            {schools.map((school) => (
              <div key={school.name} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">{school.name}</span>
                  <span className="font-semibold text-slate-900">{school.count}</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                  <div className="bg-blue-500 h-full rounded-full" style={{ width: `${school.percentage}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
