import { ArrowLeft, Download, CloudUpload } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function BatchImport() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 p-6 space-y-6">
      <header className="flex items-center sticky top-0 bg-slate-50 z-10 pb-4 border-b border-slate-100">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
          <ArrowLeft size={20} className="text-slate-900" />
        </button>
        <h2 className="text-lg font-bold text-slate-900 ml-2">学员批量导入</h2>
      </header>

      {/* Progress Section */}
      <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex justify-between items-center">
          <p className="font-bold text-slate-900">正在上传学员数据文件...</p>
          <span className="text-blue-600 text-xs font-bold bg-blue-50 px-3 py-1 rounded-full">已完成 45%</span>
        </div>
        <div className="rounded-full bg-slate-100 h-2.5 overflow-hidden">
          <div className="h-full bg-blue-600 rounded-full" style={{ width: '45%' }}></div>
        </div>
      </section>

      {/* Steps Section */}
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-3">
            <span className="bg-blue-600 text-white size-8 rounded-full flex items-center justify-center font-bold text-sm">1</span>
            下载模板
          </h3>
          <p className="text-slate-500 text-sm mb-6 leading-relaxed">请使用我们的标准 Excel 模板，以确保所有学员的光学数据都能正确映射到我们的系统。</p>
          <button className="w-full flex items-center justify-center rounded-xl h-12 bg-blue-50 text-blue-600 gap-2 text-sm font-bold hover:bg-blue-100 transition-colors">
            <Download size={18} /> 下载 Excel 表格
          </button>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-3">
            <span className="bg-blue-600 text-white size-8 rounded-full flex items-center justify-center font-bold text-sm">2</span>
            上传文件
          </h3>
          <div className="flex flex-col items-center justify-center py-10 border-2 border-dashed border-slate-200 rounded-2xl cursor-pointer hover:border-blue-300 transition-colors bg-slate-50">
            <CloudUpload size={40} className="text-slate-300 mb-3" />
            <p className="text-sm font-bold text-slate-900">拖放文件到此处</p>
            <p className="text-xs text-slate-500 mt-1">或点击浏览 (Excel表格, CSV文件)</p>
          </div>
        </div>
      </div>
    </div>
  );
}
