import { Settings, Heart, Store, Info, MessageSquare, Trash2, LogOut, ShieldCheck, ChevronRight, Verified } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const navigate = useNavigate();
  const menuItems = [
    { icon: Settings, label: '账号设置' },
    { icon: Heart, label: '我的收藏', path: '/profile/favorites' },
    { icon: Store, label: '门店信息' },
  ];

  const appItems = [
    { icon: Info, label: '关于应用' },
    { icon: MessageSquare, label: '意见反馈' },
    { icon: Trash2, label: '清除缓存', value: '128 MB' },
  ];

  return (
    <div className="pb-24">
      {/* Header */}
      <div className="flex items-center p-6 bg-white sticky top-0 z-10 border-b border-slate-100">
        <h2 className="text-lg font-bold text-slate-900 flex-1 text-center">我的</h2>
      </div>

      {/* Profile Hero Section */}
      <div className="flex p-8 bg-white mb-6 border-b border-slate-100">
        <div className="flex w-full items-center gap-6">
          <div className="relative">
            <div className="bg-blue-50 rounded-full p-1 border-2 border-blue-100">
              <img 
                alt="管理员头像" 
                className="h-20 w-20 rounded-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXrWldlVd7FP5wnvTfJ62Xgrf3wbL5eYvx5UL0L4gFFATgTHh_L6FYSiQOKwJ7Yi1miFzLSc0-_zXwoC0gCSbyU6yz53n3mNaAsjnAGX1J4xo1VUGAmA8YiD3MTmYVqQuKu-_a4cv3jJeEnUOUbah_Bukd3bTY_epWxIiXOhau2EMvKmCYERA9fqwpy4j3z0CSu7fvBNg0HGeu-cFmNF291fGkG_huaKOJJyAFOImpNt-0dnkDXf2H1LrRQ2GWSojisrSFTvjXeG8" 
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute bottom-0 right-0 bg-blue-600 text-white p-1 rounded-full border-2 border-white">
              <Verified size={14} />
            </div>
          </div>
          <div className="flex flex-col">
            <p className="text-2xl font-bold text-slate-900 leading-tight tracking-tight">管理员</p>
            <p className="text-slate-500 text-sm mt-1.5 flex items-center gap-1.5">
              <ShieldCheck size={16} className="text-blue-600" />
              系统管理员
            </p>
          </div>
        </div>
      </div>

      {/* Menu Group 1 */}
      <div className="mt-4 bg-white border-y border-slate-100">
        {menuItems.map((item, index) => (
          <div key={item.label}>
            {index > 0 && <div className="mx-6 border-t border-slate-100"></div>}
            <div 
              className="flex items-center gap-5 px-6 py-5 hover:bg-slate-50 cursor-pointer transition-colors group"
              onClick={() => item.path && navigate(item.path)}
            >
              <div className="text-blue-600 flex items-center justify-center rounded-2xl bg-blue-50 shrink-0 size-12">
                <item.icon size={22} />
              </div>
              <p className="text-base font-medium text-slate-900 flex-1">{item.label}</p>
              <ChevronRight className="text-slate-300 group-hover:translate-x-1 transition-transform" size={20} />
            </div>
          </div>
        ))}
      </div>

      {/* Menu Group 2 */}
      <div className="mt-6 bg-white border-y border-slate-100">
        {appItems.map((item, index) => (
          <div key={item.label}>
            {index > 0 && <div className="mx-6 border-t border-slate-100"></div>}
            <div className="flex items-center gap-5 px-6 py-5 hover:bg-slate-50 cursor-pointer transition-colors group">
              <div className="text-blue-600 flex items-center justify-center rounded-2xl bg-blue-50 shrink-0 size-12">
                <item.icon size={22} />
              </div>
              <p className="text-base font-medium text-slate-900 flex-1">{item.label}</p>
              {item.value && <span className="text-sm text-slate-400">{item.value}</span>}
              <ChevronRight className="text-slate-300 group-hover:translate-x-1 transition-transform" size={20} />
            </div>
          </div>
        ))}
      </div>

      {/* Logout Button */}
      <div className="mt-10 px-6">
        <button className="w-full py-4 bg-white text-rose-600 font-bold rounded-2xl border border-rose-100 hover:bg-rose-50 transition-colors flex items-center justify-center gap-2 shadow-sm">
          <LogOut size={20} />
          退出登录
        </button>
      </div>

      {/* Version Info */}
      <div className="mt-10 mb-6 text-center">
        <p className="text-xs text-slate-400">青影光学 版本 2.4.0</p>
      </div>
    </div>
  );
}
