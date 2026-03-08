import { useState, useEffect } from 'react';
import { ArrowLeft, Star, ChevronRight, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { studentService, Student } from '../services/studentService';

export default function Favorites() {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        setLoading(true);
        const data = await studentService.getFavoriteStudents();
        setFavorites(data);
      } catch (error) {
        console.error('Failed to fetch favorites:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, []);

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
        {loading ? (
          <div className="flex justify-center py-10">
            <Loader2 className="animate-spin text-blue-500" size={32} />
          </div>
        ) : favorites.length > 0 ? (
          favorites.map((student) => (
            <div 
              key={student.id} 
              className="flex items-center gap-4 bg-white p-5 rounded-2xl shadow-sm border border-slate-100 cursor-pointer hover:border-blue-200 transition-all"
              onClick={() => navigate(`/students/detail/${student.id}`)}
            >
              <div className="bg-yellow-50 p-3 rounded-full">
                <Star size={20} className="text-yellow-500 fill-yellow-500" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-slate-900">{student.name}</p>
                <p className="text-xs text-slate-500 mt-1">{student.school} {student.grade}</p>
                <p className="text-[10px] text-slate-400 mt-1">
                  收藏于: {student.created_at ? new Date(student.created_at).toLocaleDateString() : '未知'}
                </p>
              </div>
              <ChevronRight className="text-slate-300" size={20} />
            </div>
          ))
        ) : (
          <div className="text-center py-20">
            <div className="inline-flex p-4 bg-white rounded-full shadow-sm mb-4">
              <Star size={32} className="text-slate-200" />
            </div>
            <p className="text-slate-500">暂无收藏学员</p>
          </div>
        )}
      </div>
    </div>
  );
}
