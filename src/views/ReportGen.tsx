import { BarChart3, FileLineChart, Users, Star, Download, Printer } from 'lucide-react';

export default function ReportGen() {
  return (
    <div className="animate-in fade-in duration-500 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800">情报报告</h2>
          <p className="text-sm text-slate-500">汇总面试表现与知识库活动的洞察。</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { title: '人才质量矩阵', icon: Star, color: 'text-yellow-500', bg: 'bg-yellow-50' },
          { title: '知识库效率', icon: BarChart3, color: 'text-blue-500', bg: 'bg-blue-50' },
          { title: '面试转化率', icon: FileLineChart, color: 'text-green-500', bg: 'bg-green-50' }
        ].map((report) => (
          <div key={report.title} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all cursor-pointer group">
            <div className={`w-12 h-12 rounded-2xl ${report.bg} flex items-center justify-center ${report.color} mb-4 group-hover:scale-110 transition-transform`}>
              <report.icon size={24} />
            </div>
            <h3 className="font-bold text-slate-800 mb-2">{report.title}</h3>
            <p className="text-xs text-slate-500 leading-relaxed font-medium mb-6">
              对指定期间的系统性能和 ROI 指标进行全面分析。
            </p>
            <div className="flex items-center gap-2">
              <button className="flex-1 py-2 bg-slate-900 text-white rounded-lg text-[10px] font-black tracking-widest flex items-center justify-center gap-2">
                <Download size={14} /> 导出
              </button>
              <button className="p-2 bg-slate-100 rounded-lg text-slate-400 hover:bg-slate-200 transition-colors">
                <Printer size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center min-h-[300px]">
        <Users size={48} className="text-slate-200 mb-6" />
        <h3 className="text-base font-bold text-slate-800 mb-2">审计日志访问</h3>
        <p className="text-sm text-slate-400 max-w-sm">所有 AI 操作和向量检索的详细日志均可用于 SOC2 合规性审计。需要更高的权限级别。</p>
      </div>
    </div>
  );
}
