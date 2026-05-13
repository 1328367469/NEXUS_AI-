import { useState, useEffect } from 'react';
import { api } from '../lib/api';
import { KnowledgeFile } from '../types';
import { Upload, File, Trash2, MoreHorizontal, CheckCircle2, Clock, AlertCircle, Loader2 } from 'lucide-react';
import { format, parseISO } from 'date-fns';

export default function KnowledgeBase() {
  const [files, setFiles] = useState<KnowledgeFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  const fetchFiles = async () => {
    try {
      const data = await api.getKnowledgeFiles();
      setFiles(data);
    } catch (err) {
      console.error("Failed to fetch files", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      await api.addKnowledgeFile({
        name: file.name,
        type: file.type || 'application/octet-stream',
      });
      fetchFiles();
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setUploading(false);
    }
  };

  const deleteFile = async (id: string) => {
    if (confirm('您确定要删除此知识库文件吗？')) {
      try {
        await api.deleteKnowledgeFile(id);
        fetchFiles();
      } catch (err) {
        console.error("Delete failed", err);
      }
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'indexed': return <CheckCircle2 size={16} className="text-green-500" />;
      case 'processing': return <Loader2 size={16} className="text-blue-500 animate-spin" />;
      case 'error': return <AlertCircle size={16} className="text-red-500" />;
      default: return <Clock size={16} className="text-slate-400" />;
    }
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-800">知识库存清单</h2>
          <p className="text-sm text-slate-500">管理并索引文件，以便进行语义检索。</p>
        </div>
        <label className={`cursor-pointer flex items-center justify-center gap-2 px-6 py-2.5 bg-slate-900 text-white text-sm font-bold rounded-xl hover:bg-slate-800 transition-all shadow-lg active:scale-95 ${uploading ? 'opacity-50 pointer-events-none' : ''}`}>
          <Upload size={18} />
          {uploading ? '处理中...' : '上传新文件'}
          <input type="file" className="hidden" onChange={handleUpload} disabled={uploading} />
        </label>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden min-h-[500px]">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-64 gap-3">
            <Loader2 className="text-blue-500 animate-spin" size={32} />
            <p className="text-sm text-slate-500 font-medium font-sans">正在同步知识库...</p>
          </div>
        ) : files.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-96 gap-6 px-4 text-center">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 border-2 border-dashed border-slate-200">
              <File size={40} />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-800">暂无索引文件</h3>
              <p className="text-sm text-slate-500 max-w-sm mt-1">上传 PDF, DOCX 或 TXT 文件来训练 NEXUS_AI 语义引擎。</p>
            </div>
            <button className="text-blue-600 font-bold text-sm hover:underline">下载样例文档</button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[10px] border-b border-slate-100">
                <tr>
                  <th className="px-6 py-4">文件名</th>
                  <th className="px-6 py-4">大小/类型</th>
                  <th className="px-6 py-4">状态</th>
                  <th className="px-6 py-4">上传时间</th>
                  <th className="px-6 py-4 text-right">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-sans">
                {files.map((file) => (
                  <tr key={file.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100">
                          <File size={16} />
                        </div>
                        <span className="font-semibold text-slate-700">{file.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-slate-500 uppercase text-xs font-medium">{file.type.split('/')[1] || '文档'}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(file.status)}
                        <span className={`capitalize font-bold text-xs ${
                          file.status === 'indexed' ? 'text-green-600' : 
                          file.status === 'processing' ? 'text-blue-600' :
                          'text-slate-500'
                        }`}>
                          {file.status === 'indexed' ? '已索引' : file.status === 'processing' ? '处理中' : file.status}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-500 font-medium">
                      {file.createdAt ? format(typeof file.createdAt === 'string' ? parseISO(file.createdAt) : file.createdAt, 'MM月d日 HH:mm') : '刚刚'}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1.5 hover:bg-slate-200 rounded-md text-slate-600 transition-colors" title="管理分片">
                          <MoreHorizontal size={16} />
                        </button>
                        <button 
                          onClick={() => deleteFile(file.id)}
                          className="p-1.5 hover:bg-red-50 rounded-md text-slate-400 hover:text-red-500 transition-colors"
                          title="删除"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
