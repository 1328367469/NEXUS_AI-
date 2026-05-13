import { useState } from 'react';
import { Search, ListFilter, SlidersHorizontal, Sparkles, Database, Loader2 } from 'lucide-react';

export default function SemanticSearch() {
  const [queryText, setQueryText] = useState('');
  const [searching, setSearching] = useState(false);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl max-w-4xl mx-auto mt-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-black text-slate-900 mb-2">Nexus 语义引擎</h2>
          <p className="text-slate-500 font-medium">使用自然语言意图搜索跨文档知识。</p>
        </div>

        <div className="relative group">
          <input 
            type="text" 
            placeholder="搜索候选人历史、技术文档或面试记录..."
            className="w-full p-6 pl-14 bg-slate-50 border-2 border-slate-100 rounded-2xl text-lg outline-none focus:border-blue-500 focus:bg-white transition-all shadow-sm group-hover:shadow-md"
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
          />
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={24} />
          <button 
            className="absolute right-3 top-3 bottom-3 px-6 bg-slate-900 text-white rounded-xl font-bold text-sm shadow-lg hover:bg-slate-800 transition-all flex items-center gap-2"
            onClick={() => { setSearching(true); setTimeout(() => setSearching(false), 2000); }}
          >
            {searching ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
            {searching ? '查询中...' : '语义搜索'}
          </button>
        </div>

        <div className="flex items-center justify-center gap-4 mt-8">
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full text-xs font-bold text-slate-600 hover:bg-slate-200 transition-colors">
            <ListFilter size={14} />
            全库搜索
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full text-xs font-bold text-slate-600 hover:bg-slate-200 transition-colors">
            <SlidersHorizontal size={14} />
            匹配阈值: 0.82
          </button>
          <div className="h-4 w-px bg-slate-200 mx-2"></div>
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">基于向量索引 v2 驱动</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto mt-12 space-y-4">
        {searching ? (
          <div className="space-y-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm animate-pulse">
                <div className="h-4 bg-slate-100 rounded w-1/3 mb-4"></div>
                <div className="h-3 bg-slate-50 rounded w-full mb-2"></div>
                <div className="h-3 bg-slate-50 rounded w-full mb-2"></div>
                <div className="h-3 bg-slate-50 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-64 text-slate-300 gap-4 opacity-50">
            <Database size={48} strokeWidth={1.5} />
            <p className="text-sm font-medium">已准备好进行深度序列匹配。48.2k 向量已缓存。</p>
          </div>
        )}
      </div>
    </div>
  );
}
