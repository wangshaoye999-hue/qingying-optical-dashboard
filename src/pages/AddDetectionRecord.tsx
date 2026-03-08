import { ArrowLeft, MoreVertical, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { studentService } from '../services/studentService';

export default function AddDetectionRecord() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [student, setStudent] = useState<any>(null);
  const [formData, setFormData] = useState({
    detection_date: new Date().toISOString().split('T')[0],
    va_left: '5.0',
    va_right: '4.9',
    prescription_left: '',
    prescription_right: '',
    notes: ''
  });

  useEffect(() => {
    if (id) {
      fetchStudent(id);
    }
  }, [id]);

  const fetchStudent = async (studentId: string) => {
    try {
      const data = await studentService.getStudentById(studentId);
      setStudent(data);
    } catch (error) {
      console.error('Failed to fetch student:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    try {
      setLoading(true);
      await studentService.addDetectionRecord({
        student_id: id,
        detection_date: formData.detection_date,
        va_left: formData.va_left,
        va_right: formData.va_right,
        prescription_left: formData.prescription_left,
        prescription_right: formData.prescription_right,
        notes: formData.notes
      });
      navigate(`/students/detail/${id}`);
    } catch (error) {
      console.error('Failed to save record:', error);
      alert('保存失败');
    } finally {
      setLoading(false);
    }
  };

  if (!student) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Loader2 className="animate-spin text-blue-500" size={32} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-10">
      <header className="sticky top-0 z-10 flex items-center bg-white px-6 py-6 border-b border-slate-100">
        <button onClick={() => navigate(-1)} className="text-slate-900 hover:bg-slate-100 p-2 rounded-full transition-colors">
          <ArrowLeft size={20} />
        </button>
        <h1 className="flex-1 text-center text-lg font-bold text-slate-900 tracking-tight">检测记录填写</h1>
        <button className="text-slate-900 hover:bg-slate-100 p-2 rounded-full transition-colors">
          <MoreVertical size={20} />
        </button>
      </header>

      <main className="p-6 space-y-6">
        {/* Student Profile */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-2xl">
            {student.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <h2 className="text-lg font-bold text-slate-900">{student.name}</h2>
              <span className="text-[10px] px-2 py-0.5 bg-blue-50 text-blue-600 rounded-full font-bold">{new Date().getFullYear() - student.birth_year}岁</span>
            </div>
            <p className="text-slate-500 text-xs mt-1">档案编号：{student.id.substring(0, 8)}</p>
          </div>
        </div>

        {/* Form Section */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <span className="w-1 h-4 bg-blue-600 rounded-full"></span>
            检测信息录入
          </h3>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">检测日期</label>
              <input 
                type="date" 
                value={formData.detection_date} 
                onChange={e => setFormData({...formData, detection_date: e.target.value})}
                className="w-full rounded-xl border-slate-100 bg-slate-50 py-3.5 px-4 text-sm text-slate-900" 
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">左眼裸眼视力</label>
                <select 
                  value={formData.va_left}
                  onChange={e => setFormData({...formData, va_left: e.target.value})}
                  className="w-full rounded-xl border-slate-100 bg-slate-50 py-3.5 px-4 text-sm text-slate-900"
                >
                  <option>4.0</option>
                  <option>4.1</option>
                  <option>4.2</option>
                  <option>4.3</option>
                  <option>4.4</option>
                  <option>4.5</option>
                  <option>4.6</option>
                  <option>4.7</option>
                  <option>4.8</option>
                  <option>4.9</option>
                  <option>5.0</option>
                  <option>5.1</option>
                  <option>5.2</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">右眼裸眼视力</label>
                <select 
                  value={formData.va_right}
                  onChange={e => setFormData({...formData, va_right: e.target.value})}
                  className="w-full rounded-xl border-slate-100 bg-slate-50 py-3.5 px-4 text-sm text-slate-900"
                >
                  <option>4.0</option>
                  <option>4.1</option>
                  <option>4.2</option>
                  <option>4.3</option>
                  <option>4.4</option>
                  <option>4.5</option>
                  <option>4.6</option>
                  <option>4.7</option>
                  <option>4.8</option>
                  <option>4.9</option>
                  <option>5.0</option>
                  <option>5.1</option>
                  <option>5.2</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">左眼戴镜度数</label>
                <input 
                  type="text" 
                  placeholder="如: -2.00" 
                  value={formData.prescription_left}
                  onChange={e => setFormData({...formData, prescription_left: e.target.value})}
                  className="w-full rounded-xl border-slate-100 bg-slate-50 py-3.5 px-4 text-sm text-slate-900" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">右眼戴镜度数</label>
                <input 
                  type="text" 
                  placeholder="如: -1.75" 
                  value={formData.prescription_right}
                  onChange={e => setFormData({...formData, prescription_right: e.target.value})}
                  className="w-full rounded-xl border-slate-100 bg-slate-50 py-3.5 px-4 text-sm text-slate-900" 
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">备注</label>
              <textarea 
                placeholder="请输入备注内容..." 
                value={formData.notes}
                onChange={e => setFormData({...formData, notes: e.target.value})}
                className="w-full rounded-xl border-slate-100 bg-slate-50 py-3.5 px-4 h-24 text-sm text-slate-900"
              ></textarea>
            </div>
            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-sm transition-all flex items-center justify-center gap-2"
            >
              {loading && <Loader2 className="animate-spin" size={20} />}
              提交新增检测记录
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
