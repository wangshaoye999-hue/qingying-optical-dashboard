import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, User } from 'lucide-react';

export default function Layout() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <main className="flex-1 overflow-y-auto pb-20">
        <Outlet />
      </main>
      <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-slate-100 pb-safe shadow-sm">
        <div className="flex max-w-lg mx-auto h-16">
          <Link to="/" className={`flex-1 flex flex-col items-center justify-center transition-colors ${location.pathname === '/' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}>
            <LayoutDashboard size={22} />
            <span className="text-[10px] font-bold mt-1 uppercase tracking-tighter">首页</span>
          </Link>
          <Link to="/students" className={`flex-1 flex flex-col items-center justify-center transition-colors ${location.pathname === '/students' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}>
            <Users size={22} />
            <span className="text-[10px] font-bold mt-1 uppercase tracking-tighter">学员</span>
          </Link>
          <Link to="/profile" className={`flex-1 flex flex-col items-center justify-center transition-colors ${location.pathname === '/profile' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}>
            <User size={22} />
            <span className="text-[10px] font-bold mt-1 uppercase tracking-tighter">我的</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}
