import { Compass, Map, Flag, Target, TrendingUp, Sparkles } from 'lucide-react';

export default function CareerPlanner() {
  return (
    <div className="space-y-6 animate-in slide-in-from-top-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">职业规划指南</h2>
          <p className="text-sm text-slate-500">基于 AI 的长期职业路径设计。</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm min-h-[500px] flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mb-6 shadow-inner">
              <Compass size={40} />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">初始化路径模拟</h3>
            <p className="text-sm text-slate-500 max-w-sm mb-8">
              从人才套件中选择一名候选人，开始生成其 12-36 个月的职业模拟报告。
            </p>
            <button className="px-8 py-3 bg-slate-900 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all active:scale-95">
              浏览候选人
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">模拟指标</h4>
            <div className="space-y-6">
              {[
                { label: '职位晋升', icon: TrendingUp, color: 'text-green-500', bg: 'bg-green-50' },
                { label: '技能缺口覆盖', icon: Target, color: 'text-blue-500', bg: 'bg-blue-50' },
                { label: '市场基准', icon: Flag, color: 'text-purple-500', bg: 'bg-purple-50' },
                { label: '留任预测', icon: Sparkles, color: 'text-orange-500', bg: 'bg-orange-50' }
              ].map((m) => (
                <div key={m.label} className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl ${m.bg} flex items-center justify-center ${m.color}`}>
                    <m.icon size={20} />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold text-slate-800">{m.label}</p>
                    <div className="h-1 w-full bg-slate-100 rounded-full mt-2"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl shadow-xl text-white">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
              <Map size={14} className="text-yellow-400" />
              战略模式
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed font-medium mb-6">
              启用战略模式以在生成算法中优先考虑留任率和招聘成本。
            </p>
            <div className="flex items-center justify-between p-3 bg-slate-800 rounded-lg border border-slate-700">
              <span className="text-[10px] font-bold">模式: 标准</span>
              <button className="text-[10px] font-black text-blue-400">切换</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
