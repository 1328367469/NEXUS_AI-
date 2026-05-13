import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import { KnowledgeFile } from '../types';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalResumes: 0,
    totalJDs: 0,
    totalQuestions: 0
  });
  const [recentFiles, setRecentFiles] = useState<KnowledgeFile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [s, files] = await Promise.all([
          api.getStats(),
          api.getKnowledgeFiles()
        ]);
        setStats(s);
        setRecentFiles(files.slice(0, 5));
      } catch (err) {
        console.error("Dashboard data fetch failed", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" id="stats-grid">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm transition-all hover:shadow-md">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">系统用户总数</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{stats.totalUsers.toLocaleString()}</p>
          <div className="mt-2 text-xs text-green-600 flex items-center gap-1 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
            活跃节点: 1
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm transition-all hover:shadow-md">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">知识库文档</p>
          <div className="flex items-baseline gap-2 mt-1">
            <p className="text-2xl font-bold text-slate-900">{recentFiles.length}</p>
          </div>
          <div className="mt-2 text-xs text-slate-400 font-medium">基于语义级检索引擎</div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm transition-all hover:shadow-md">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">简历解析总数</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{stats.totalResumes.toLocaleString()}</p>
          <div className="mt-2 text-xs text-blue-600 font-medium">ATS 穿透成功率 98%</div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm transition-all hover:shadow-md">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">题库汇总</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{stats.totalQuestions}</p>
          <div className="mt-2 text-xs text-orange-600 font-medium">包含 3 个核心维度</div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Knowledge Operations */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col min-h-[400px]">
          <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 rounded-t-xl">
            <h3 className="font-semibold text-slate-800">近期知识库操作</h3>
            <button className="text-xs text-blue-600 font-bold hover:underline">管理知识库</button>
          </div>
          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-slate-50/80 text-slate-500 font-semibold border-b border-slate-100">
                <tr>
                  <th className="px-6 py-4">文件名</th>
                  <th className="px-6 py-4">类型</th>
                  <th className="px-6 py-4">状态</th>
                  <th className="px-6 py-4">最后更新</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentFiles.length > 0 ? (
                  recentFiles.map((file) => (
                    <tr key={file.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-medium text-slate-700">{file.name}</td>
                      <td className="px-6 py-4 capitalize text-slate-500">{file.type}</td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 bg-green-50 text-green-700 rounded-md text-[10px] font-bold uppercase">
                          {file.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-400 text-xs">
                        {new Date(file.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr className="italic text-slate-400">
                    <td className="px-6 py-8" colSpan={4}>暂无近期索引任务。</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="font-semibold text-slate-800 mb-4">JD 分析匹配率</h3>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-slate-500 font-medium uppercase">当前准确度</span>
              <span className="text-xs font-black text-slate-900">92%</span>
            </div>
            <div className="w-full bg-slate-100 h-2.5 rounded-full mb-6 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-full rounded-full transition-all duration-1000 shadow-sm" style={{ width: '92%' }}></div>
            </div>
            <button className="w-full py-2.5 bg-slate-900 text-white text-xs font-bold rounded-lg hover:bg-slate-800 transition-all shadow-md active:scale-95">
              重训 JD 分类器
            </button>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="font-semibold text-slate-800 mb-4 text-sm uppercase tracking-wider">异步任务队列</h3>
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-orange-50 flex items-center justify-center text-orange-600 text-xs font-black border border-orange-100">T1</div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-slate-800 truncate">技能提取 - 用户 #8821</p>
                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex-1 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-orange-400 h-full rounded-full transition-all duration-700" style={{ width: '65%' }}></div>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400">65%</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 text-xs font-black border border-indigo-100">T2</div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-slate-800 truncate">职业路径模拟 - 用户 #9012</p>
                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex-1 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-indigo-400 h-full rounded-full transition-all duration-700" style={{ width: '30%' }}></div>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400">30%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Banner */}
      <div className="bg-[#1e293b] p-6 lg:p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between text-white shadow-xl border border-slate-700/50 gap-6">
        <div className="flex flex-col md:flex-row gap-8 items-center text-center md:text-left">
          <div className="md:border-r border-slate-700 md:pr-8">
            <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-black">已生成报告</p>
            <p className="text-3xl font-black mt-1">4,810</p>
          </div>
          <div className="max-w-md">
            <h4 className="text-base font-bold flex items-center gap-2 justify-center md:justify-start">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
              自动题库调优已启用
            </h4>
            <p className="text-sm text-slate-400 mt-1 leading-relaxed">
              基于用户答案的强化学习正在不断提升问题的相关性，每日提升约 <span className="text-blue-400 font-bold">0.2%</span>。
            </p>
          </div>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none px-6 py-2.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs font-bold border border-slate-700 transition-all active:scale-95">
            查看报告
          </button>
          <button className="flex-1 md:flex-none px-6 py-2.5 bg-blue-500 hover:bg-blue-400 rounded-lg text-xs font-bold transition-all shadow-lg shadow-blue-500/20 active:scale-95">
            强制模型更新
          </button>
        </div>
      </div>
    </div>
  );
}
