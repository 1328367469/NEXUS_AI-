import { useState, useEffect } from 'react';
import { api } from '../lib/api';
import { 
  BookOpen, 
  Plus, 
  Search, 
  Filter, 
  MoreHorizontal,
  Tag as TagIcon,
  BrainCircuit,
  Loader2,
  Trash2
} from 'lucide-react';

interface Question {
  id: string;
  title: string;
  category: string;
  difficulty: string;
  tags: string[];
  createdAt: string;
}

export default function QuestionBank() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newQuestion, setNewQuestion] = useState({
    title: '',
    category: 'Frontend',
    difficulty: 'Medium',
    tags: ''
  });

  const fetchQuestions = async () => {
    try {
      const data = await api.getQuestions();
      setQuestions(data.map((q: any) => ({
        ...q,
        tags: typeof q.tags === 'string' ? JSON.parse(q.tags) : q.tags
      })));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, []);

  const handleAdd = async () => {
    try {
      await api.addQuestion({
        ...newQuestion,
        tags: newQuestion.tags.split(',').map(t => t.trim())
      });
      fetchQuestions();
      setShowAddModal(false);
      setNewQuestion({ title: '', category: 'Frontend', difficulty: 'Medium', tags: '' });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
            <BrainCircuit size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">题库阵列</h2>
            <p className="text-slate-500 font-medium text-xs uppercase tracking-widest mt-0.5">Knowledge Matrix Management</p>
          </div>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-indigo-700 transition-all shadow-md active:scale-95"
        >
          <Plus size={18} />
          新增题目
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="搜索题干、考点或关联技术栈..."
            className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-sm"
          />
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-700 flex items-center gap-2 hover:bg-slate-50 shadow-sm transition-all">
            <Filter size={18} className="text-slate-400" />
            过滤
          </button>
        </div>
      </div>

      {/* Questions List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-100 text-slate-500 font-semibold uppercase tracking-wider text-[10px]">
              <th className="px-6 py-4">题干 / 考核要点</th>
              <th className="px-6 py-4">分类</th>
              <th className="px-6 py-4">难度</th>
              <th className="px-6 py-4">标签</th>
              <th className="px-6 py-4 text-right">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 italic text-slate-400">
            {loading ? (
              <tr>
                <td colSpan={5} className="px-6 py-20 text-center">
                  <div className="flex flex-col items-center gap-3">
                    <Loader2 className="animate-spin text-indigo-500" size={32} />
                    <p className="font-bold text-slate-400 uppercase tracking-widest text-[10px]">正在检索系统阵列...</p>
                  </div>
                </td>
              </tr>
            ) : questions.length > 0 ? (
              questions.map((q) => (
                <tr key={q.id} className="hover:bg-indigo-50/30 transition-colors not-italic">
                  <td className="px-6 py-4">
                    <p className="font-bold text-slate-800 leading-relaxed max-w-md">{q.title}</p>
                    <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-tighter">ID: {q.id}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg font-bold text-[10px] uppercase">
                      {q.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-lg font-bold text-[10px] uppercase ${
                      q.difficulty === 'Hard' ? 'bg-red-50 text-red-600' :
                      q.difficulty === 'Medium' ? 'bg-orange-50 text-orange-600' :
                      'bg-green-50 text-green-600'
                    }`}>
                      {q.difficulty}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {q.tags.map((tag, idx) => (
                        <span key={idx} className="flex items-center gap-1 text-[10px] bg-indigo-50 text-indigo-600 px-1.5 py-0.5 rounded font-bold">
                          <TagIcon size={8} />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-slate-600 transition-all">
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-slate-400">暂无题目内容。</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="p-6 border-b border-slate-100">
              <h3 className="text-xl font-bold text-slate-900">新增面试题</h3>
              <p className="text-sm text-slate-500 font-medium">题目将同步至前端 APP 刷题模块</p>
            </div>
            <div className="p-6 space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase">题干内容</label>
                <textarea 
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium h-24"
                  value={newQuestion.title}
                  onChange={(e) => setNewQuestion({...newQuestion, title: e.target.value})}
                  placeholder="例如：React Fiber 架构解决了什么核心问题？"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase">分类</label>
                  <select 
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-bold"
                    value={newQuestion.category}
                    onChange={(e) => setNewQuestion({...newQuestion, category: e.target.value})}
                  >
                    <option>Frontend</option>
                    <option>Backend</option>
                    <option>Architecture</option>
                    <option>Network</option>
                    <option>System Design</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase">难度</label>
                  <select 
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-bold"
                    value={newQuestion.difficulty}
                    onChange={(e) => setNewQuestion({...newQuestion, difficulty: e.target.value})}
                  >
                    <option>Easy</option>
                    <option>Medium</option>
                    <option>Hard</option>
                  </select>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase">关联标签 (逗号分隔)</label>
                <input 
                  type="text" 
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium"
                  value={newQuestion.tags}
                  onChange={(e) => setNewQuestion({...newQuestion, tags: e.target.value})}
                  placeholder="Framework, React, Performance"
                />
              </div>
            </div>
            <div className="p-6 bg-slate-50 rounded-b-3xl flex gap-3">
              <button 
                onClick={() => setShowAddModal(false)}
                className="flex-1 py-3 bg-white text-slate-600 rounded-xl text-sm font-bold border border-slate-200 hover:bg-slate-50 transition-all active:scale-95"
              >
                取消
              </button>
              <button 
                onClick={handleAdd}
                className="flex-1 py-3 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-500/20 active:scale-95"
              >
                确认保存
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
