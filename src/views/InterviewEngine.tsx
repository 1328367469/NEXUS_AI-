import { useState } from 'react';
import { api } from '../lib/api';
import { generateInterviewQuestions } from '../lib/gemini';
import { 
  Play, 
  MessageCircle, 
  FileCheck, 
  AlertTriangle, 
  BrainCircuit,
  Save,
  ChevronRight,
  Loader2
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export default function InterviewEngine() {
  const [jd, setJd] = useState('');
  const [questions, setQuestions] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!jd) return;
    setGenerating(true);
    try {
      const res = await generateInterviewQuestions(jd, ['Javascript', 'React', 'Better-SQLite3']);
      setQuestions(res);
      // Save session
      await api.addInterview({
        title: 'Technical Assessment',
        questions: res,
        status: 'draft'
      });
    } catch (err) {
      console.error(err);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">面试模拟引擎</h2>
          <p className="text-sm text-slate-500">生成针对性的技术评估问答。</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-50">历史记录</button>
          <button className="px-6 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold hover:bg-slate-800 transition-all shadow-lg active:scale-95">新建引擎实例</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Config Column */ }
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
              <BrainCircuit size={16} className="text-blue-500" />
              配置参数
            </h3>
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block">参考 JD</label>
                <textarea 
                  className="w-full h-32 p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-blue-500 transition-all resize-none"
                  placeholder="请输入职位描述..."
                  value={jd}
                  onChange={(e) => setJd(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block">难度</label>
                  <select className="w-full p-2 bg-slate-50 border border-slate-200 rounded text-xs font-medium">
                    <option>标准</option>
                    <option>专家</option>
                    <option>架构/困难</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block">持续时间</label>
                  <select className="w-full p-2 bg-slate-50 border border-slate-200 rounded text-xs font-medium">
                    <option>30 分钟</option>
                    <option>60 分钟</option>
                  </select>
                </div>
              </div>
              <button 
                onClick={handleGenerate}
                disabled={generating || !jd}
                className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl text-xs hover:bg-blue-500 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {generating ? <Loader2 size={14} className="animate-spin" /> : <Play size={14} fill="white" />}
                生成面试问题
              </button>
            </div>
          </div>

          <div className="bg-orange-50 p-6 rounded-2xl border border-orange-100 border-l-4 border-l-orange-500">
            <h4 className="text-xs font-bold text-orange-800 mb-2 flex items-center gap-2">
              <AlertTriangle size={14} />
              操作提示
            </h4>
            <p className="text-[11px] text-orange-700 leading-relaxed font-medium">
              生成问题将消耗 AI 额度。这些问题针对技术岗位进行了优化，可能包含编码挑战。请确保候选人可以访问 Nexus 沙盒。
            </p>
          </div>
        </div>

        {/* Interaction Column */ }
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm border-t-4 border-t-blue-500 min-h-[500px] flex flex-col">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
              <div className="flex items-center gap-3">
                <MessageCircle size={18} className="text-blue-500" />
                <span className="font-bold text-slate-800 text-sm">问题序列</span>
              </div>
              <div className="flex gap-4 items-center">
                <span className="text-[10px] font-bold text-slate-400">状态: {questions ? '就绪' : '空闲'}</span>
                {questions && <button className="p-1 px-2 bg-slate-900 text-white rounded text-[10px] font-black">开始面试</button>}
              </div>
            </div>
            
            <div className="flex-1 p-8 overflow-y-auto">
              {!questions && !generating ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-30 gap-4">
                  <div className="w-16 h-16 border-2 border-dashed border-slate-300 rounded-full flex items-center justify-center">
                    <BrainCircuit size={24} />
                  </div>
                  <p className="text-sm font-medium">配置参数并点击“生成”以产生问题。</p>
                </div>
              ) : generating ? (
                <div className="space-y-8">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="space-y-3 animate-pulse">
                      <div className="h-4 bg-slate-100 rounded w-full"></div>
                      <div className="h-20 bg-slate-50 rounded-xl w-full"></div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="prose prose-sm prose-slate max-w-none">
                  <ReactMarkdown>{questions}</ReactMarkdown>
                  <div className="mt-12 h-64 border-2 border-dashed border-slate-100 rounded-2xl flex items-center justify-center text-slate-300 font-medium italic">
                    候选人工作区界面
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 px-6 border-t border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-slate-300 animate-pulse"></div>
                  <span className="text-[10px] font-bold text-slate-500">报告引擎空闲</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-slate-300"></div>
                  <span className="text-[10px] font-bold text-slate-500">训练模式关闭</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded text-[10px] font-black text-slate-600 hover:bg-slate-50 transition-all">
                  <ChevronRight size={14} />
                  跳过问题
                </button>
                <button className="flex items-center gap-2 px-4 py-1.5 bg-blue-600 text-white rounded text-[10px] font-black shadow-md shadow-blue-600/10 hover:bg-blue-500 transition-all">
                  <Save size={14} />
                  记录回答
                </button>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
                <FileCheck size={24} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-800">最终建议报告引擎</h4>
                <p className="text-xs text-slate-500">环节结束后生成最终的录用/不录用建议报告。</p>
              </div>
            </div>
            <button className="px-6 py-2 bg-slate-100 text-slate-400 cursor-not-allowed rounded-lg text-xs font-black">已锁定</button>
          </div>
        </div>
      </div>
    </div>
  );
}
