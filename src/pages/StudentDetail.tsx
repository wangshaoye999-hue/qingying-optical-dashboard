import { ArrowLeft, Star, Phone, Edit3, PlusCircle, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { studentService } from '../services/studentService';

export default function StudentDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [student, setStudent] = useState<any>(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchStudentData(id);
    }
  }, [id]);

  const fetchStudentData = async (studentId: string) => {
    try {
      setLoading(true);
      const data = await studentService.getStudentById(studentId);
      setStudent(data);
      setIsFavorite(data.is_favorite || false);
    } catch (error) {
      console.error('Failed to fetch student details:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = async () => {
    if (!student?.id) return;
    try {
      const newStatus = !isFavorite;
      await studentService.toggleFavorite(student.id, newStatus);
      setIsFavorite(newStatus);
    } catch (error: any) {
      console.error('Failed to toggle favorite:', error);
      alert('操作失败: ' + (error.message || '未知错误') + '\n请确保已在数据库中运行了添加 is_favorite 列的 SQL。');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Loader2 className="animate-spin text-blue-500" size={40} />
      </div>
    );
  }

  if (!student) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <p className="text-slate-500 mb-4">未找到学员信息</p>
        <button onClick={() => navigate('/students')} className="text-blue-500 font-medium">返回列表</button>
      </div>
    );
  }

  const latestRecord = student.detection_records && student.detection_records.length > 0 
    ? student.detection_records[0] 
    : null;

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <header className="flex items-center p-4 border-b border-slate-200 bg-white sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-full">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-bold ml-2 flex-1 text-center">学员详情</h1>
        <button 
          onClick={toggleFavorite}
          className={`p-2 hover:bg-slate-100 rounded-full transition-colors ${isFavorite ? 'text-yellow-400' : 'text-slate-400 hover:text-yellow-400'}`}
        >
          <Star size={20} fill={isFavorite ? "currentColor" : "none"} />
        </button>
      </header>

      <div className="p-4 space-y-3">
        {/* Profile Section */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex gap-5 items-center">
            <div className="h-20 w-20 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-3xl">
              {student.name.charAt(0)}
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-slate-900">{student.name}</h2>
                <span className="px-2 py-0.5 bg-blue-50 text-blue-600 text-[10px] font-bold rounded-full">常规学员</span>
              </div>
              <p className="text-slate-500 text-xs">{student.gender} | {new Date().getFullYear() - student.birth_year}岁 | {student.birth_year}年出生</p>
              <p className="text-blue-600 text-xs font-medium flex items-center gap-1">
                <Phone size={12} /> {student.phone}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-slate-100">
            <div>
              <p className="text-slate-400 text-[10px] uppercase tracking-wider">就读学校</p>
              <p className="text-slate-900 font-medium text-sm mt-1">{student.school}</p>
            </div>
            <div>
              <p className="text-slate-400 text-[10px] uppercase tracking-wider">所在班级</p>
              <p className="text-slate-900 font-medium text-sm mt-1">{student.grade}</p>
            </div>
          </div>
        </div>

        {/* Clinical Record */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-base font-bold text-slate-900 mb-4">临床档案</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-xl">
              <p className="text-slate-500 text-[10px] mb-1">初次配镜</p>
              <p className="font-bold text-sm text-slate-900">{student.is_first_glasses ? '是' : '否'}</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl">
              <p className="text-slate-500 text-[10px] mb-1">是否散瞳</p>
              <p className="font-bold text-sm text-slate-900">{student.has_pupil_dilation ? '是' : '否'}</p>
            </div>
          </div>
        </div>

        {/* Latest Detection */}
        {latestRecord && (
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-base font-bold text-slate-900">最新检测概览</h3>
              <span className="text-slate-400 text-[10px]">检测时间：{latestRecord.detection_date}</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="border border-slate-100 p-4 rounded-xl">
                <p className="text-slate-500 text-[10px] mb-3 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>裸眼视力
                </p>
                <div className="flex justify-between items-end">
                  <div><span className="text-slate-400 text-[10px]">左眼</span><p className="text-lg font-bold text-slate-900">{latestRecord.va_left}</p></div>
                  <div><span className="text-slate-400 text-[10px]">右眼</span><p className="text-lg font-bold text-slate-900">{latestRecord.va_right}</p></div>
                </div>
              </div>
              <div className="border border-slate-100 p-4 rounded-xl">
                <p className="text-slate-500 text-[10px] mb-3 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-400"></span>配镜度数
                </p>
                <div className="flex justify-between items-end">
                  <div><span className="text-slate-400 text-[10px]">左眼</span><p className="text-lg font-bold text-slate-900">{latestRecord.prescription_left}</p></div>
                  <div><span className="text-slate-400 text-[10px]">右眼</span><p className="text-lg font-bold text-slate-900">{latestRecord.prescription_right}</p></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* History */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-base font-bold text-slate-900 mb-6">历史检测记录</h3>
          <div className="space-y-6">
            {student.detection_records?.map((record: any, i: number) => (
              <div key={record.id} className="relative pl-6 before:absolute before:left-[5px] before:top-2 before:bottom-[-24px] before:w-0.5 before:bg-slate-100 last:before:hidden">
                <div className={`absolute left-0 top-1.5 size-3 rounded-full ${i === 0 ? 'bg-blue-600' : 'bg-slate-300'}`}></div>
                <div className="bg-slate-50 p-4 rounded-xl">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-sm text-slate-900">{record.detection_date}</span>
                    <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full font-bold">检测记录</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <p className="text-slate-400 text-[10px] uppercase">裸眼视力</p>
                      <p className="font-medium text-slate-900">{record.va_left} / {record.va_right}</p>
                    </div>
                    <div>
                      <p className="text-slate-400 text-[10px] uppercase">配镜度数</p>
                      <p className="font-medium text-slate-900">{record.prescription_left} / {record.prescription_right}</p>
                    </div>
                  </div>
                  {record.notes && <p className="text-[10px] text-slate-500 mt-2 italic">备注：{record.notes}</p>}
                </div>
              </div>
            ))}
            {(!student.detection_records || student.detection_records.length === 0) && (
              <p className="text-center text-slate-400 text-sm">暂无检测记录</p>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="fixed bottom-16 left-0 right-0 bg-white p-3 flex gap-3 border-t border-slate-100">
        <button 
          onClick={() => navigate(`/students/edit/${student.id}`)}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-white text-slate-600 border border-slate-200 text-sm font-medium rounded-lg shadow-sm hover:bg-slate-50"
        >
          <Edit3 size={16} /> 修改信息
        </button>
        <button 
          onClick={() => navigate(`/students/add-record/${student.id}`)}
          className="flex-[1.5] flex items-center justify-center gap-1.5 py-2.5 bg-blue-500 text-white text-sm font-medium rounded-lg shadow-sm hover:bg-blue-600"
        >
          <PlusCircle size={16} /> 新增检测记录
        </button>
      </div>
    </div>
  );
}
