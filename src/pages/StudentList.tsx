import { useState, useEffect } from 'react';
import { Search, ChevronRight, Calendar, Plus, UserPlus, FileUp, Loader2, Download } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { studentService, Student } from '../services/studentService';
import * as XLSX from 'xlsx';

export default function StudentList() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchStudents();
  }, [searchQuery]);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const data = await studentService.getStudents(searchQuery);
      setStudents(data);
    } catch (error) {
      console.error('Failed to fetch students:', error);
    } finally {
      setLoading(false);
    }
  };

  const exportToExcel = () => {
    const exportData = students.map(s => ({
      '姓名': s.name,
      '性别': s.gender,
      '出生年份': s.birth_year,
      '手机号': s.phone,
      '学校': s.school,
      '班级': s.grade,
      '是否初次配镜': s.is_first_glasses ? '是' : '否',
      '是否散瞳史': s.has_pupil_dilation ? '是' : '否',
      '建档日期': s.created_at ? new Date(s.created_at).toLocaleDateString() : ''
    }));

    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, '学员名单');
    XLSX.writeFile(wb, `学员名单_${new Date().toISOString().split('T')[0]}.xlsx`);
    setIsDropdownOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="sticky top-0 bg-slate-50 z-10 p-6 pb-2 border-b border-slate-100">
        <div className="flex items-center justify-between relative">
          <h2 className="text-2xl font-bold text-slate-900">学员列表</h2>
          <button 
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="bg-blue-600 text-white p-2.5 rounded-xl hover:bg-blue-700 transition-colors shadow-sm"
          >
            <Plus size={20} />
          </button>
          {isDropdownOpen && (
            <div className="absolute right-0 top-14 w-48 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-20">
              <button 
                onClick={() => { navigate('/students/entry'); setIsDropdownOpen(false); }}
                className="flex items-center gap-3 px-5 py-3 hover:bg-slate-50 w-full text-left text-slate-700"
              >
                <UserPlus size={18} className="text-blue-600" />
                <span className="text-sm font-medium">学员信息录入</span>
              </button>
              <button 
                onClick={() => { navigate('/students/import'); setIsDropdownOpen(false); }}
                className="flex items-center gap-3 px-5 py-3 hover:bg-slate-50 w-full text-left text-slate-700"
              >
                <FileUp size={18} className="text-blue-600" />
                <span className="text-sm font-medium">学员批量导入</span>
              </button>
              <button 
                onClick={exportToExcel}
                className="flex items-center gap-3 px-5 py-3 hover:bg-slate-50 w-full text-left text-slate-700 border-t border-slate-50 mt-1"
              >
                <Download size={18} className="text-emerald-600" />
                <span className="text-sm font-medium">导出学员名单</span>
              </button>
            </div>
          )}
        </div>
        <div className="relative mt-4">
          <Search className="absolute left-4 top-3.5 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="搜索姓名、手机号" 
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-100 bg-white shadow-sm focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>
      <div className="p-6 space-y-4">
        {loading ? (
          <div className="flex justify-center py-10">
            <Loader2 className="animate-spin text-blue-500" size={32} />
          </div>
        ) : students.length > 0 ? (
          students.map((student) => (
            <div 
              key={student.id} 
              onClick={() => navigate(`/students/detail/${student.id}`)}
              className="flex items-center gap-4 bg-white p-5 rounded-2xl shadow-sm border border-slate-100 cursor-pointer hover:border-blue-200 transition-all"
            >
              <div className="h-16 w-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-xl">
                {student.name.charAt(0)}
              </div>
              <div className="flex-1">
                <p className="font-bold text-slate-900">{student.name}</p>
                <p className="text-xs text-slate-500 mt-1">{student.school} {student.grade}</p>
                <div className="flex items-center gap-1.5 mt-2 text-blue-600 text-xs font-medium">
                  <Calendar size={14} />
                  <span>最近检测: {student.created_at ? new Date(student.created_at).toLocaleDateString() : '无'}</span>
                </div>
              </div>
              <ChevronRight className="text-slate-300" size={20} />
            </div>
          ))
        ) : (
          <div className="text-center py-10 text-slate-500">
            未找到学员
          </div>
        )}
      </div>
    </div>
  );
}
