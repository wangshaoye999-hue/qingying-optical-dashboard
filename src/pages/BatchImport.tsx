import React, { useState, useRef } from 'react';
import { ArrowLeft, Download, CloudUpload, Loader2, CheckCircle2, AlertCircle, FileSpreadsheet } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';
import { studentService } from '../services/studentService';

interface ImportResult {
  success: number;
  failed: number;
  errors: string[];
}

export default function BatchImport() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importing, setImporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<ImportResult | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const downloadTemplate = () => {
    const templateData = [
      {
        '姓名': '张三',
        '性别': '男',
        '出生年份': 2012,
        '手机号': '13800138000',
        '学校': '第一实验小学',
        '班级': '三年级1班',
        '是否初次配镜(是/否)': '否',
        '是否散瞳(是/否)': '否',
        '左眼裸眼视力': '4.8',
        '右眼裸眼视力': '5.0',
        '左眼配镜度数': '-1.25',
        '右眼配镜度数': '-1.50',
        '备注': '无'
      }
    ];

    const ws = XLSX.utils.json_to_sheet(templateData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, '学员导入模板');
    XLSX.writeFile(wb, '学员批量导入模板.xlsx');
  };

  const handleFile = async (file: File) => {
    if (!file) return;
    setImporting(true);
    setProgress(0);
    setResult(null);

    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet) as any[];

        if (jsonData.length === 0) {
          throw new Error('导出文件为空');
        }

        let successCount = 0;
        let failedCount = 0;
        const errors: string[] = [];

        for (let i = 0; i < jsonData.length; i++) {
          const row = jsonData[i];
          try {
            // Map row to student and record
            const student = {
              name: String(row['姓名'] || '').trim(),
              gender: String(row['性别'] || '男'),
              birth_year: parseInt(row['出生年份']) || new Date().getFullYear() - 10,
              phone: String(row['手机号'] || ''),
              school: String(row['学校'] || ''),
              grade: String(row['班级'] || ''),
              is_first_glasses: row['是否初次配镜(是/否)'] === '是',
              has_pupil_dilation: row['是否散瞳(是/否)'] === '是'
            };

            const record = {
              detection_date: new Date().toISOString().split('T')[0],
              va_left: String(row['左眼裸眼视力'] || ''),
              va_right: String(row['右眼裸眼视力'] || ''),
              prescription_left: String(row['左眼配镜度数'] || ''),
              prescription_right: String(row['右眼配镜度数'] || ''),
              notes: String(row['备注'] || '')
            };

            if (!student.name) {
              throw new Error(`第 ${i + 2} 行：姓名不能为空`);
            }

            await studentService.createStudentWithRecord(student, record);
            successCount++;
          } catch (err: any) {
            failedCount++;
            errors.push(err.message || `第 ${i + 2} 行处理失败`);
          }
          setProgress(Math.round(((i + 1) / jsonData.length) * 100));
        }

        setResult({ success: successCount, failed: failedCount, errors });
      } catch (err: any) {
        console.error('Import failed:', err);
        setResult({ success: 0, failed: 1, errors: [err.message || '文件解析失败'] });
      } finally {
        setImporting(false);
      }
    };
    reader.readAsArrayBuffer(file);
  };

  const onDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 space-y-6">
      <header className="flex items-center sticky top-0 bg-slate-50 z-10 pb-4 border-b border-slate-100">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
          <ArrowLeft size={20} className="text-slate-900" />
        </button>
        <h2 className="text-lg font-bold text-slate-900 ml-2">学员批量导入</h2>
      </header>

      {importing && (
        <section className="bg-white p-6 rounded-2xl border border-blue-100 shadow-sm space-y-4 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
              <p className="font-bold text-slate-900">正在导入数据...</p>
            </div>
            <span className="text-blue-600 text-xs font-bold bg-blue-50 px-3 py-1 rounded-full">
              {progress}%
            </span>
          </div>
          <div className="rounded-full bg-slate-100 h-2.5 overflow-hidden">
            <div 
              className="h-full bg-blue-600 rounded-full transition-all duration-300" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </section>
      )}

      {result && (
        <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-lg space-y-4 animate-in zoom-in-95 duration-300">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900">导入结果汇报</h3>
            <div className="flex gap-2">
              <span className="flex items-center gap-1 text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full text-xs font-bold">
                <CheckCircle2 size={14} /> 成功: {result.success}
              </span>
              {result.failed > 0 && (
                <span className="flex items-center gap-1 text-rose-600 bg-rose-50 px-3 py-1 rounded-full text-xs font-bold">
                  <AlertCircle size={14} /> 失败: {result.failed}
                </span>
              )}
            </div>
          </div>
          
          {result.errors.length > 0 && (
            <div className="max-h-40 overflow-y-auto bg-slate-50 p-4 rounded-xl space-y-2">
              {result.errors.map((err, i) => (
                <p key={i} className="text-xs text-rose-500 flex items-start gap-2">
                  <span className="shrink-0">•</span> {err}
                </p>
              ))}
            </div>
          )}

          <button 
            onClick={() => navigate('/students')}
            className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold text-sm shadow-blue-200 shadow-lg hover:bg-blue-700 transition-all"
          >
            返回学员列表
          </button>
        </section>
      )}

      <div className="space-y-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm group">
          <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-3">
            <span className="bg-blue-600 text-white size-8 rounded-full flex items-center justify-center font-bold text-sm">1</span>
            下载模板
          </h3>
          <p className="text-slate-500 text-sm mb-6 leading-relaxed">请使用我们的标准 Excel 模板，以确保所有学员的光学数据都能正确映射到我们的系统。</p>
          <button 
            onClick={downloadTemplate}
            className="w-full flex items-center justify-center rounded-xl h-12 bg-blue-50 text-blue-600 gap-2 text-sm font-bold hover:bg-blue-100 transition-all active:scale-[0.98]"
          >
            <Download size={18} /> 下载 Excel 模板
          </button>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-3">
            <span className="bg-blue-600 text-white size-8 rounded-full flex items-center justify-center font-bold text-sm">2</span>
            上传文件
          </h3>
          <input 
            type="file" 
            ref={fileInputRef}
            onChange={(e) => e.target.files && handleFile(e.target.files[0])}
            accept=".xlsx, .xls, .csv"
            className="hidden"
          />
          <div 
            onDragEnter={onDrag}
            onDragLeave={onDrag}
            onDragOver={onDrag}
            onDrop={onDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`
              flex flex-col items-center justify-center py-12 border-2 border-dashed rounded-2xl cursor-pointer transition-all
              ${dragActive ? 'border-blue-500 bg-blue-50' : 'border-slate-200 bg-slate-50 hover:border-blue-300 hover:bg-white'}
            `}
          >
            <div className={`p-4 rounded-full mb-4 transition-colors ${dragActive ? 'bg-blue-100 text-blue-600' : 'bg-white text-slate-300'}`}>
              <CloudUpload size={40} />
            </div>
            <p className="text-sm font-bold text-slate-900">拖放文件到此处</p>
            <p className="text-xs text-slate-500 mt-2">或点击浏览 (Excel 表格, CSV 文件)</p>
          </div>
        </div>

        <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 flex gap-4">
          <div className="bg-white p-3 rounded-xl text-blue-600 shrink-0">
            <FileSpreadsheet size={24} />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-bold text-blue-900">支持批量导入检测记录</p>
            <p className="text-xs text-blue-700 leading-relaxed">
              导入时将同时为您创建学员档案和第一条视力检测记录。如需更新旧记录，请在学员详情中手动添加。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
