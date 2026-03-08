import { ArrowLeft, Star, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Favorites() {
  const navigate = useNavigate();
  const favorites = [
    { name: '张小明', school: '实验小学三年级1班', date: '2023-10-24' },
    { name: '李悦然', school: '中华路小学二年级4班', date: '2023-10-21' },
    { name: '王浩南', school: '实验小学四年级2班', date: '2023-10-15' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-10">
      <header className="flex items-center p-6 border-b border-slate-100 bg-white sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
          <ArrowLeft size={20} className="text-slate-900" />
        </button>
        <h1 className="text-lg font-bold text-slate-900 ml-2 flex-1 text-center">我的收藏</h1>
        <div className="w-10"></div>
      </header>

      <div className="p-6 space-y-4">
        {favorites.map((student) => (
          <div 
            key={student.name} 
            className="flex items-center gap-4 bg-white p-5 rounded-2xl shadow-sm border border-slate-100 cursor-pointer hover:border-blue-200 transition-all"
            onClick={() => navigate('/students/detail')}
          >
            <div className="bg-yellow-50 p-3 rounded-full">
              <Star size={20} className="text-yellow-500 fill-yellow-500" />
            </div>
            <div className="flex-1">
              <p className="font-bold text-slate-900">{student.name}</p>
              <p className="text-xs text-slate-500 mt-1">{student.school}</p>
              <p className="text-[10px] text-slate-400 mt-1">收藏于: {student.date}</p>
            </div>
            <ChevronRight className="text-slate-300" size={20} />
          </div>
        ))}
      </div>
    </div>
  );
}
