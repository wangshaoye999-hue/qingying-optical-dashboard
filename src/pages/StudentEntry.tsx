import { useState } from 'react';
import { ArrowLeft, User, School, Eye, Save, X, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { studentService } from '../services/studentService';

export default function StudentEntry() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    gender: '男',
    birth_year: '',
    phone: '',
    school: '',
    grade: '',
    is_first_glasses: false,
    has_pupil_dilation: false,
    record_type: '',
    detection_date: new Date().toISOString().split('T')[0],
    va_right: '',
    va_left: '',
    prescription_right: '',
    prescription_left: '',
    notes: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      // 1. Create student
      const student = await studentService.createStudent({
        name: formData.name,
        gender: formData.gender,
        birth_year: parseInt(formData.birth_year) || 0,
        phone: formData.phone,
        school: formData.school,
        grade: formData.grade,
        is_first_glasses: formData.is_first_glasses,
        has_pupil_dilation: formData.has_pupil_dilation
      });

      // 2. Create initial detection record
      await studentService.addDetectionRecord({
        student_id: student.id,
        detection_date: formData.detection_date,
        va_right: formData.va_right,
        va_left: formData.va_left,
        prescription_right: formData.prescription_right,
        prescription_left: formData.prescription_left,
        notes: formData.notes
      });

      navigate('/students');
    } catch (error) {
      console.error('Failed to save student:', error);
      alert('保存失败，请检查网络或填写信息');
    } finally {
      setLoading(false);
    }
  };

  const calculateAge = (year: string) => {
    if (!year) return '--';
    const currentYear = new Date().getFullYear();
    return currentYear - parseInt(year);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-10">
      <header className="flex items-center p-4 border-b border-slate-200 bg-white sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-full">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-bold ml-2 flex-1 text-center">学员信息录入</h1>
        <div className="text-blue-500 text-sm font-semibold">清瑛眼镜</div>
      </header>

      <form className="p-4 space-y-6" onSubmit={handleSubmit}>
        <section>
          <h2 className="text-lg font-bold flex items-center gap-2 mb-4"><User size={20} className="text-blue-500" />基本信息</h2>
          <div className="grid grid-cols-1 gap-4">
            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium">记录类型</span>
              <input 
                className="w-full rounded-lg border-slate-200 bg-slate-50 h-12 px-3" 
                placeholder="请输入记录类型" 
                type="text"
                value={formData.record_type}
                onChange={e => setFormData({...formData, record_type: e.target.value})}
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium">姓名</span>
              <input 
                className="w-full rounded-lg border-slate-200 bg-slate-50 h-12 px-3" 
                placeholder="请输入学员姓名" 
                type="text" 
                required
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </label>
            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium">性别</span>
              <div className="flex gap-3">
                <button 
                  type="button" 
                  onClick={() => setFormData({...formData, gender: '男'})}
                  className={`flex-1 rounded-lg border h-12 font-medium ${formData.gender === '男' ? 'border-blue-500 bg-blue-50 text-blue-600' : 'border-slate-200 bg-slate-50'}`}
                >男</button>
                <button 
                  type="button" 
                  onClick={() => setFormData({...formData, gender: '女'})}
                  className={`flex-1 rounded-lg border h-12 font-medium ${formData.gender === '女' ? 'border-blue-500 bg-blue-50 text-blue-600' : 'border-slate-200 bg-slate-50'}`}
                >女</button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium">出生年份</span>
                <input 
                  className="w-full rounded-lg border-slate-200 bg-slate-50 h-12 px-3" 
                  placeholder="年" 
                  type="number"
                  value={formData.birth_year}
                  onChange={e => setFormData({...formData, birth_year: e.target.value})}
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium">年龄 (自动)</span>
                <input className="w-full rounded-lg border-slate-200 bg-slate-100 text-slate-500 h-12 px-3" disabled value={calculateAge(formData.birth_year)}/>
              </label>
            </div>
          </div>
        </section>

        <section className="pt-4 border-t border-slate-100">
          <h2 className="text-lg font-bold flex items-center gap-2 mb-4"><School size={20} className="text-blue-500" />学校与联系方式</h2>
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium">学校名称</span>
                <input 
                  className="w-full rounded-lg border-slate-200 bg-slate-50 h-12 px-3" 
                  placeholder="例如：青瑛中学" 
                  type="text"
                  value={formData.school}
                  onChange={e => setFormData({...formData, school: e.target.value})}
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium">班级 / 年级</span>
                <input 
                  className="w-full rounded-lg border-slate-200 bg-slate-50 h-12 px-3" 
                  placeholder="例如：7年级2班" 
                  type="text"
                  value={formData.grade}
                  onChange={e => setFormData({...formData, grade: e.target.value})}
                />
              </label>
            </div>
            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium">家长手机号</span>
              <input 
                className="w-full rounded-lg border-slate-200 bg-slate-50 h-12 px-3" 
                placeholder="请输入11位手机号" 
                type="tel"
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
              />
            </label>
          </div>
        </section>

        <section className="pt-4 border-t border-slate-100">
          <h2 className="text-lg font-bold flex items-center gap-2 mb-4"><Eye size={20} className="text-blue-500" />临床详情</h2>
          <div className="space-y-4">
            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium">是否首次配镜</span>
              <div className="flex gap-3">
                <button 
                  type="button" 
                  onClick={() => setFormData({...formData, is_first_glasses: true})}
                  className={`flex-1 rounded-lg border h-12 font-medium ${formData.is_first_glasses ? 'border-blue-500 bg-blue-50 text-blue-600' : 'border-slate-200 bg-slate-50'}`}
                >是</button>
                <button 
                  type="button" 
                  onClick={() => setFormData({...formData, is_first_glasses: false})}
                  className={`flex-1 rounded-lg border h-12 font-medium ${!formData.is_first_glasses ? 'border-blue-500 bg-blue-50 text-blue-600' : 'border-slate-200 bg-slate-50'}`}
                >否</button>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium">散瞳（扩瞳）史</span>
              <div className="flex gap-3">
                <button 
                  type="button" 
                  onClick={() => setFormData({...formData, has_pupil_dilation: true})}
                  className={`flex-1 rounded-lg border h-12 font-medium ${formData.has_pupil_dilation ? 'border-blue-500 bg-blue-50 text-blue-600' : 'border-slate-200 bg-slate-50'}`}
                >是</button>
                <button 
                  type="button" 
                  onClick={() => setFormData({...formData, has_pupil_dilation: false})}
                  className={`flex-1 rounded-lg border h-12 font-medium ${!formData.has_pupil_dilation ? 'border-blue-500 bg-blue-50 text-blue-600' : 'border-slate-200 bg-slate-50'}`}
                >否</button>
              </div>
            </div>
          </div>
        </section>

        <section className="pt-4 border-t border-slate-100">
          <h3 className="text-md font-semibold mb-4">初次检测记录</h3>
          <label className="flex flex-col gap-2 mb-4">
            <span className="text-sm font-medium">检测日期</span>
            <input 
              className="w-full rounded-lg border-slate-200 bg-slate-50 h-12 px-3" 
              type="date"
              value={formData.detection_date}
              onChange={e => setFormData({...formData, detection_date: e.target.value})}
            />
          </label>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-slate-500">
                  <th className="py-2 text-left">项目</th>
                  <th className="py-2 text-center">右眼</th>
                  <th className="py-2 text-center">左眼</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-3 font-medium">裸眼视力</td>
                  <td className="px-1">
                    <input 
                      className="w-full rounded-lg border-slate-200 bg-slate-50 text-center h-10" 
                      placeholder="右" 
                      type="text"
                      value={formData.va_right}
                      onChange={e => setFormData({...formData, va_right: e.target.value})}
                    />
                  </td>
                  <td className="px-1">
                    <input 
                      className="w-full rounded-lg border-slate-200 bg-slate-50 text-center h-10" 
                      placeholder="左" 
                      type="text"
                      value={formData.va_left}
                      onChange={e => setFormData({...formData, va_left: e.target.value})}
                    />
                  </td>
                </tr>
                <tr>
                  <td className="py-3 font-medium">眼镜处方</td>
                  <td className="px-1">
                    <input 
                      className="w-full rounded-lg border-slate-200 bg-slate-50 text-center h-10" 
                      placeholder="右" 
                      type="text"
                      value={formData.prescription_right}
                      onChange={e => setFormData({...formData, prescription_right: e.target.value})}
                    />
                  </td>
                  <td className="px-1">
                    <input 
                      className="w-full rounded-lg border-slate-200 bg-slate-50 text-center h-10" 
                      placeholder="左" 
                      type="text"
                      value={formData.prescription_left}
                      onChange={e => setFormData({...formData, prescription_left: e.target.value})}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium">备注</span>
            <textarea 
              className="w-full rounded-lg border-slate-200 bg-slate-50 p-3 h-24" 
              placeholder="请输入详细检测备注..."
              value={formData.notes}
              onChange={e => setFormData({...formData, notes: e.target.value})}
            ></textarea>
          </label>
        </section>

        <div className="pt-8 flex flex-col gap-3">
          <button 
            className="w-full bg-blue-500 text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-2 disabled:opacity-50" 
            type="submit"
            disabled={loading}
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />} 
            保存学员信息
          </button>
          <button 
            className="w-full bg-slate-100 text-slate-600 font-semibold py-4 rounded-xl flex items-center justify-center gap-2" 
            type="button"
            onClick={() => navigate(-1)}
          >
            <X size={20} /> 取消并丢弃
          </button>
        </div>
      </form>
    </div>
  );
}
