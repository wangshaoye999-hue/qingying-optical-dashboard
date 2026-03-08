import { useState, useEffect } from 'react';
import { ArrowLeft, Check, Loader2 } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { studentService } from '../services/studentService';

export default function EditStudent() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    gender: '男',
    birth_year: '',
    phone: '',
    school: '',
    grade: '',
    is_first_glasses: false,
    has_pupil_dilation: false
  });

  useEffect(() => {
    if (id) {
      fetchStudent(id);
    }
  }, [id]);

  const fetchStudent = async (studentId: string) => {
    try {
      setFetching(true);
      const data = await studentService.getStudentById(studentId);
      setFormData({
        name: data.name,
        gender: data.gender,
        birth_year: data.birth_year.toString(),
        phone: data.phone,
        school: data.school,
        grade: data.grade,
        is_first_glasses: data.is_first_glasses,
        has_pupil_dilation: data.has_pupil_dilation
      });
    } catch (error) {
      console.error('Failed to fetch student:', error);
    } finally {
      setFetching(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    try {
      setLoading(true);
      await studentService.updateStudent(id, {
        name: formData.name,
        gender: formData.gender,
        birth_year: parseInt(formData.birth_year) || 0,
        phone: formData.phone,
        school: formData.school,
        grade: formData.grade,
        is_first_glasses: formData.is_first_glasses,
        has_pupil_dilation: formData.has_pupil_dilation
      });
      navigate(`/students/detail/${id}`);
    } catch (error) {
      console.error('Failed to update student:', error);
      alert('更新失败');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Loader2 className="animate-spin text-blue-500" size={32} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-10">
      <header className="sticky top-0 z-10 flex items-center bg-white px-4 py-4 border-b border-slate-200">
        <button onClick={() => navigate(-1)} className="text-slate-600">
          <ArrowLeft size={20} />
        </button>
        <h1 className="flex-1 text-center text-lg font-bold tracking-tight">修改学员信息</h1>
        <button onClick={handleSubmit} disabled={loading} className="text-blue-500 font-bold">
          {loading ? <Loader2 className="animate-spin" size={20} /> : <Check size={20} />}
        </button>
      </header>

      <main className="p-4 space-y-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 space-y-4">
            <h2 className="font-bold text-lg">基本信息</h2>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">姓名</label>
              <input 
                type="text" 
                value={formData.name} 
                onChange={e => setFormData({...formData, name: e.target.value})}
                className="w-full rounded-lg border-slate-200 bg-slate-50 py-3 px-4" 
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">性别</label>
                <select 
                  value={formData.gender}
                  onChange={e => setFormData({...formData, gender: e.target.value})}
                  className="w-full rounded-lg border-slate-200 bg-slate-50 py-3 px-4"
                >
                  <option>男</option>
                  <option>女</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">出生年份</label>
                <input 
                  type="number" 
                  value={formData.birth_year} 
                  onChange={e => setFormData({...formData, birth_year: e.target.value})}
                  className="w-full rounded-lg border-slate-200 bg-slate-50 py-3 px-4" 
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">联系电话</label>
              <input 
                type="tel" 
                value={formData.phone} 
                onChange={e => setFormData({...formData, phone: e.target.value})}
                className="w-full rounded-lg border-slate-200 bg-slate-50 py-3 px-4" 
              />
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 space-y-4">
            <h2 className="font-bold text-lg">学校与班级</h2>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">学校</label>
              <input 
                type="text" 
                value={formData.school} 
                onChange={e => setFormData({...formData, school: e.target.value})}
                className="w-full rounded-lg border-slate-200 bg-slate-50 py-3 px-4" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">班级/年级</label>
              <input 
                type="text" 
                value={formData.grade} 
                onChange={e => setFormData({...formData, grade: e.target.value})}
                className="w-full rounded-lg border-slate-200 bg-slate-50 py-3 px-4" 
              />
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 space-y-4">
            <h2 className="font-bold text-lg">临床详情</h2>
            <div className="flex gap-4">
              <label className="flex items-center gap-2">
                <input 
                  type="checkbox" 
                  checked={formData.is_first_glasses} 
                  onChange={e => setFormData({...formData, is_first_glasses: e.target.checked})}
                />
                <span className="text-sm">是否首次配镜</span>
              </label>
              <label className="flex items-center gap-2">
                <input 
                  type="checkbox" 
                  checked={formData.has_pupil_dilation} 
                  onChange={e => setFormData({...formData, has_pupil_dilation: e.target.checked})}
                />
                <span className="text-sm">是否有散瞳史</span>
              </label>
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-blue-500 text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading && <Loader2 className="animate-spin" size={20} />}
            保存修改
          </button>
        </form>
      </main>
    </div>
  );
}
