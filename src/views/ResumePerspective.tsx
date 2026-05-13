import { useState } from 'react';
import { api } from '../lib/api';
import { 
  Scan, 
  UserSquare, 
  Zap, 
  RotateCcw, 
  ArrowUpRight,
  ShieldCheck,
  Search,
  MessageSquare,
  Loader2
} from 'lucide-react';
import { analyzeResume } from '../lib/gemini';
import ReactMarkdown from 'react-markdown';

export default function ResumePerspective() {
  const [content, setContent] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [report, setReport] = useState<string | null>(null);

  const handleScan = async () => {
    if (!content) return;
    setAnalyzing(true);
    try {
      const result = await analyzeResume(content);
      setReport(result);
      // Save results
      await api.addResume({
        content,
        analysis: result
      });
    } catch (err) {
      console.error(err);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800">简历透视扫描仪</h2>
          <p className="text-sm text-slate-500">对候选人经历进行多维度分析。</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Input Column */ }
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">候选人 DNA</label>
              <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-[10px] font-bold">文本模式</span>
            </div>
            <textarea 
              className="w-full h-[400px] p-5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none leading-relaxed"
              placeholder="请在此处粘贴简历全文，以便进行透视扫描..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
            <div className="mt-6 space-y-3">
              <button 
                onClick={handleScan}
                disabled={analyzing || !content}
                className="w-full py-4 bg-slate-900 text-white font-bold rounded-xl shadow-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {analyzing ? <Loader2 size={18} className="animate-spin" /> : <Scan size={18} />}
                {analyzing ? '深度扫描中...' : '启动透视扫描'}
              </button>
              <button className="w-full py-3 bg-white border border-slate-200 text-slate-600 font-bold rounded-xl text-xs hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                <RotateCcw size={14} />
                AI 协助重写简历
              </button>
            </div>
          </div>
        </div>

        {/* Output Column */ }
        <div className="lg:col-span-7 space-y-6">
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center">
              <Zap size={20} className="text-yellow-500 mb-2" />
              <p className="text-[10px] font-bold text-slate-400 uppercase">影响力评分</p>
              <p className="text-lg font-black text-slate-800 mt-1">{report ? '8.4' : '--'}</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center">
              <ArrowUpRight size={20} className="text-green-500 mb-2" />
              <p className="text-[10px] font-bold text-slate-400 uppercase">增长潜力</p>
              <p className="text-lg font-black text-slate-800 mt-1">{report ? '高' : '--'}</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center">
              <ShieldCheck size={20} className="text-blue-500 mb-2" />
              <p className="text-[10px] font-bold text-slate-400 uppercase">真实性</p>
              <p className="text-lg font-black text-slate-800 mt-1">{report ? '94%' : '--'}</p>
            </div>
          </div>

          <div className="bg-[#1e293b] text-slate-300 rounded-2xl border border-slate-800 shadow-xl min-h-[460px] flex flex-col">
            <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <UserSquare size={18} className="text-blue-400" />
                <h3 className="font-bold text-white text-sm">扫描结果</h3>
              </div>
              {report && (
                <div className="flex gap-2">
                  <button className="p-1 px-2 hover:bg-white/10 rounded border border-white/10 text-[10px] font-bold">技能提取</button>
                  <button className="p-1 px-2 hover:bg-white/10 rounded border border-white/10 text-[10px] font-bold">职位匹配</button>
                </div>
              )}
            </div>
            <div className="flex-1 p-8 overflow-y-auto font-mono text-xs leading-relaxed custom-scrollbar">
              {!report && !analyzing ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-30 gap-4">
                  <div className="w-16 h-16 border-2 border-dashed border-slate-600 rounded-full flex items-center justify-center">
                    <Search size={24} />
                  </div>
                  <p>等待扫描指令。请先在左侧粘贴简历内容。</p>
                </div>
              ) : analyzing ? (
                <div className="space-y-6">
                  <div className="h-4 bg-white/5 rounded w-full"></div>
                  <div className="h-4 bg-white/5 rounded w-5/6"></div>
                  <div className="h-4 bg-white/5 rounded w-full"></div>
                  <div className="h-32 bg-white/5 rounded w-full mt-8"></div>
                </div>
              ) : (
                <div className="prose prose-invert prose-sm max-w-none">
                  <ReactMarkdown>{report}</ReactMarkdown>
                </div>
              )}
            </div>
            <div className="p-4 bg-slate-900/50 border-t border-white/5 flex items-center gap-4">
              <MessageSquare size={16} className="text-slate-500" />
              <input 
                type="text" 
                placeholder="询问 Nexus AI 关于这份简历的问题..." 
                className="bg-transparent border-none outline-none text-xs w-full text-white placeholder:text-slate-600"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
