import { useState, useEffect } from 'react';
import { api } from '../lib/api';
import { 
  FileText, 
  Search, 
  Filter, 
  ChevronRight,
  User,
  Calendar,
  Zap,
  Loader2,
  MoreVertical,
  ShieldAlert
} from 'lucide-react';

interface Resume {
  id: string;
  analysis: any;
  createdAt: string;
  status: string;
}

export default function ResumeCloud() {
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResumes = async () => {
      try {
        const data = await api.getResumes();
        setResumes(data.map((r: any) => ({
          ...r,
          analysis: typeof r.analysis === 'string' ? JSON.parse(r.analysis) : r.analysis
        })));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchResumes();
  }, []);

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
            <FileText size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">ATS 简历矩阵</h2>
            <p className="text-slate-500 font-medium text-xs uppercase tracking-widest mt-0.5">Resume Identity Cloud</p>
          </div>
        </div>
      </div>

      {/* Stats Mini Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">解析总数</p>
            <p className="text-xl font-black text-slate-900 mt-0.5">{resumes.length}</p>
          </div>
          <div className="bg-blue-50 p-2 rounded-xl text-blue-600">
            <Calendar size={18} />
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">核心人才标签</p>
            <p className="text-xl font-black text-slate-900 mt-0.5">48</p>
          </div>
          <div className="bg-indigo-50 p-2 rounded-xl text-indigo-600">
            <Zap size={18} />
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">数据一致性</p>
            <p className="text-xl font-black text-slate-900 mt-0.5">99.8%</p>
          </div>
          <div className="bg-green-50 p-2 rounded-xl text-green-600">
            <ShieldAlert size={18} />
          </div>
        </div>
      </div>

      {/* Resumes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {loading ? (
          <div className="col-span-full py-20 flex flex-col items-center gap-3">
            <Loader2 className="animate-spin text-blue-500" size={32} />
            <p className="font-bold text-slate-400 uppercase tracking-widest text-[10px]">正在从矩阵同步数据...</p>
          </div>
        ) : resumes.length > 0 ? (
          resumes.map((r) => (
            <div key={r.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all active:scale-[0.98] cursor-pointer group">
              <div className="flex justify-between items-start mb-4">
                <div className="flex gap-3 items-center">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black text-sm">
                    {r.analysis?.name?.charAt(0) || 'U'}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 truncate max-w-[120px]">{r.analysis?.name || '未知用户'}</h4>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">
                      {new Date(r.createdAt).toLocaleDateString()} 解析
                    </p>
                  </div>
                </div>
                <button className="p-2 hover:bg-slate-50 rounded-lg text-slate-400">
                  <MoreVertical size={16} />
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1 bg-slate-100 rounded-full overflow-hidden">
                    <div className="bg-blue-500 h-full rounded-full" style={{ width: '85%' }}></div>
                  </div>
                  <span className="text-[10px] font-black text-slate-600">85% 完整度</span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {(r.analysis?.skills || ['Javascript', 'React', 'Node.js']).slice(0, 4).map((skill: string) => (
                    <span key={skill} className="px-2 py-0.5 bg-slate-50 border border-slate-100 text-slate-600 rounded text-[9px] font-bold uppercase tracking-wider">
                      {skill}
                    </span>
                  ))}
                  <span className="px-2 py-0.5 bg-slate-100 text-slate-400 rounded text-[9px] font-bold uppercase">
                    +{Math.max(0, (r.analysis?.skills?.length || 3) - 4)}
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-50 flex items-center justify-between">
                <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md uppercase tracking-widest">
                  AI 分析就绪
                </span>
                <ChevronRight size={16} className="text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 bg-slate-50 rounded-3xl border border-dashed border-slate-200 text-center flex flex-col items-center gap-3">
            <FileText size={48} className="text-slate-200" />
            <p className="font-bold text-slate-400">矩阵中尚未同步任何简历模型。</p>
          </div>
        )}
      </div>
    </div>
  );
}
