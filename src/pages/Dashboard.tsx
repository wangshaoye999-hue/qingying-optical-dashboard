import { useState, useEffect } from 'react';
import { TrendingUp, Users, Eye, Loader2 } from 'lucide-react';
import { studentService, DashboardStats } from '../services/studentService';

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const data = await studentService.getDashboardStats();
        setStats(data);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch dashboard stats:', err);
        setError('加载数据失败，请稍后重试');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-center text-red-500">
        <p>{error}</p>
        <button 
          onClick={() => window.location.reload()}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg"
        >
          重试
        </button>
      </div>
    );
  }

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
              <h3 className="text-4xl font-bold mt-2 text-slate-900">
                {stats?.totalStudents.toLocaleString()}
              </h3>
            </div>
            <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
              <Users size={24} />
            </div>
          </div>
          <div className="mt-6 flex items-center gap-1.5 text-emerald-600 text-sm font-medium">
            <TrendingUp size={16} />
            <span>实时数据</span>
            <span className="text-slate-400 font-normal ml-1">当前统计</span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-500 text-sm font-medium">今日检测数量</p>
              <h3 className="text-4xl font-bold mt-2 text-slate-900">
                {stats?.todayDetections}
              </h3>
            </div>
            <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
              <Eye size={24} />
            </div>
          </div>
          <div className="mt-6 flex items-center gap-1.5 text-emerald-600 text-sm font-medium">
            <TrendingUp size={16} />
            <span>实时数据</span>
            <span className="text-slate-400 font-normal ml-1">今日累计</span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm sm:col-span-2">
          <h4 className="text-base font-bold text-slate-900 mb-6">各学校学员分布</h4>
          <div className="space-y-5">
            {stats?.schoolDistribution.length === 0 ? (
              <p className="text-slate-500 text-center py-4">暂无学校数据</p>
            ) : (
              stats?.schoolDistribution.map((school) => (
                <div key={school.name} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">{school.name}</span>
                    <span className="font-semibold text-slate-900">{school.count}</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                    <div 
                      className="bg-blue-500 h-full rounded-full transition-all duration-500" 
                      style={{ width: `${school.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
