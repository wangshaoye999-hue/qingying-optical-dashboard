import React, { useState, useEffect } from 'react';
import { ArrowLeft, Check, Loader2, Trash2, Edit2, X } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { studentService } from '../services/studentService';

export default function EditStudent() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [records, setRecords] = useState<any[]>([]);
  const [editingRecord, setEditingRecord] = useState<any>(null);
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
      setRecords(data.detection_records || []);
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

  const handleDeleteRecord = async (recordId: string) => {
    if (!window.confirm('确定要删除这条检测记录吗？此操作不可撤销。')) return;
    try {
      await studentService.deleteDetectionRecord(recordId);
      setRecords(records.filter(r => r.id !== recordId));
    } catch (error) {
      console.error('Failed to delete record:', error);
      alert('删除失败');
    }
  };

  const handleUpdateRecord = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingRecord) return;
    try {
      const updated = await studentService.updateDetectionRecord(editingRecord.id, {
        va_left: editingRecord.va_left,
        va_right: editingRecord.va_right,
        prescription_left: editingRecord.prescription_left,
        prescription_right: editingRecord.prescription_right,
        notes: editingRecord.notes,
        detection_date: editingRecord.detection_date
      });
      setRecords(records.map(r => r.id === updated.id ? updated : r));
      setEditingRecord(null);
    } catch (error) {
      console.error('Failed to update record:', error);
      alert('保存失败');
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
    <div className="min-h-screen bg-slate-50 pb-24">
      <header className="sticky top-0 z-10 flex items-center bg-white px-4 py-4 border-b border-slate-200">
        <button onClick={() => navigate(-1)} className="text-slate-600">
          <ArrowLeft size={20} />
        </button>
        <h1 className="flex-1 text-center text-lg font-bold tracking-tight">修改学员信息</h1>
        <button onClick={handleSubmit} disabled={loading} className="text-blue-500 font-bold">
          {loading ? <Loader2 className="animate-spin" size={20} /> : <Check size={20} />}
        </button>
      </header>

      <main className="p-4 space-y-6">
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
        </form>

        <section className="space-y-4">
          <h2 className="font-bold text-lg px-1">历史检测记录管理</h2>
          <div className="space-y-3">
            {records.map((record) => (
              <div key={record.id} className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="font-bold text-sm text-slate-900">{record.detection_date}</p>
                    <p className="text-xs text-slate-400 mt-0.5">VA: {record.va_left}/{record.va_right} | 度数: {record.prescription_left || '无'}/{record.prescription_right || '无'}</p>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setEditingRecord(record)}
                      className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button 
                      onClick={() => handleDeleteRecord(record.id)}
                      className="p-2 bg-rose-50 text-rose-600 rounded-lg hover:bg-rose-100 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
            {records.length === 0 && (
              <p className="text-center text-slate-400 text-sm py-4">暂无历史记录</p>
            )}
          </div>
        </section>
      </main>

      {editingRecord && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center sm:items-center p-4 animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-lg rounded-t-3xl sm:rounded-2xl p-6 shadow-xl animate-in slide-in-from-bottom-10 duration-300">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold">修改检测记录</h3>
              <button onClick={() => setEditingRecord(null)} className="text-slate-400"><X size={24} /></button>
            </div>
            <form onSubmit={handleUpdateRecord} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500">检测日期</label>
                <input 
                  type="date"
                  value={editingRecord.detection_date}
                  onChange={e => setEditingRecord({...editingRecord, detection_date: e.target.value})}
                  className="w-full rounded-xl border-slate-100 bg-slate-50 py-3 px-4 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500">左眼视力</label>
                  <input 
                    type="text"
                    value={editingRecord.va_left}
                    onChange={e => setEditingRecord({...editingRecord, va_left: e.target.value})}
                    className="w-full rounded-xl border-slate-100 bg-slate-50 py-3 px-4 text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500">右眼视力</label>
                  <input 
                    type="text"
                    value={editingRecord.va_right}
                    onChange={e => setEditingRecord({...editingRecord, va_right: e.target.value})}
                    className="w-full rounded-xl border-slate-100 bg-slate-50 py-3 px-4 text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500">左眼度数</label>
                  <input 
                    type="text"
                    value={editingRecord.prescription_left}
                    onChange={e => setEditingRecord({...editingRecord, prescription_left: e.target.value})}
                    className="w-full rounded-xl border-slate-100 bg-slate-50 py-3 px-4 text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500">右眼度数</label>
                  <input 
                    type="text"
                    value={editingRecord.prescription_right}
                    onChange={e => setEditingRecord({...editingRecord, prescription_right: e.target.value})}
                    className="w-full rounded-xl border-slate-100 bg-slate-50 py-3 px-4 text-sm"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500">备注</label>
                <textarea 
                  value={editingRecord.notes}
                  onChange={e => setEditingRecord({...editingRecord, notes: e.target.value})}
                  className="w-full rounded-xl border-slate-100 bg-slate-50 py-3 px-4 h-20 text-sm"
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl shadow-lg mt-4"
              >
                保存变更
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-md border-t border-slate-100">
        <button 
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl shadow-lg flex items-center justify-center gap-2"
        >
          {loading && <Loader2 className="animate-spin" size={20} />}
          保存所有修改
        </button>
      </div>
    </div>
  );
}
