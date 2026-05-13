import { useState } from 'react';
import { api } from '../lib/api';
import { Upload, FileSearch, CheckCircle, Target, Sparkles, Loader2 } from 'lucide-react';
import { matchJD } from '../lib/gemini';
import ReactMarkdown from 'react-markdown';

export default function JDMatcher() {
  const [jd, setJd] = useState('');
  const [resume, setResume] = useState('');
  const [matching, setMatching] = useState(false);
  const [report, setReport] = useState<string | null>(null);

  const handleMatch = async () => {
    if (!jd || !resume) return;
    setMatching(true);
    try {
      const result = await matchJD(resume, jd);
      setReport(result);
      // Save results
      await api.addJD({
        title: 'JD Match Analysis',
        content: jd,
        matchScore: 85, // Mock score for now
        matchReport: result
      });
    } catch (err) {
      console.error(err);
    } finally {
      setMatching(false);
    }
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Recruitment IQ: JD 匹配器</h2>
          <p className="text-sm text-slate-500">量化候选人与职位要求的契合度。</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Side */ }
        <div className="space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 block">职位描述 (JD)</label>
            <textarea 
              className="w-full h-48 p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              placeholder="请在此粘贴职位要求..."
              value={jd}
              onChange={(e) => setJd(e.target.value)}
            />
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 block">候选人简历</label>
            <textarea 
              className="w-full h-48 p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              placeholder="请在此粘贴候选人简历内容..."
              value={resume}
              onChange={(e) => setResume(e.target.value)}
            />
          </div>
          <button 
            onClick={handleMatch}
            disabled={matching || !jd || !resume}
            className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-600/20 hover:bg-blue-500 transition-all flex items-center justify-center gap-3 disabled:opacity-50 active:scale-95"
          >
            {matching ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                正在进行向量对齐分析...
              </>
            ) : (
              <>
                <Target size={20} />
                生成匹配报告
              </>
            )}
          </button>
        </div>

        {/* Results Side */ }
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col min-h-[500px] overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
            <Sparkles size={18} className="text-blue-500" />
            <h3 className="font-bold text-slate-800">智能分析报告</h3>
          </div>
          <div className="flex-1 p-6 overflow-y-auto">
            {!report && !matching ? (
              <div className="h-full flex flex-col items-center justify-center text-center gap-4 opacity-50">
                <FileSearch size={48} className="text-slate-300" />
                <p className="text-sm font-medium text-slate-500">等待输入以生成交叉熵分析报告。</p>
              </div>
            ) : matching ? (
              <div className="space-y-4 animate-pulse">
                <div className="h-32 bg-slate-100 rounded-xl"></div>
                <div className="h-4 bg-slate-100 rounded w-3/4"></div>
                <div className="h-4 bg-slate-100 rounded w-1/2"></div>
                <div className="h-20 bg-slate-100 rounded-xl"></div>
              </div>
            ) : (
              <div className="prose prose-sm prose-slate max-w-none prose-headings:text-slate-900 prose-strong:text-blue-600">
                <ReactMarkdown>{report}</ReactMarkdown>
              </div>
            )}
          </div>
          {report && (
            <div className="p-4 bg-blue-50 border-t border-blue-100 flex items-center justify-between">
              <span className="text-xs font-bold text-blue-700 uppercase tracking-widest px-2">分析已完成</span>
              <button className="text-xs font-black text-blue-600 hover:underline">导出 PDF</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
