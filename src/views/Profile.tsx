import { useState, useEffect } from 'react';
import { api, User as UserType } from '../lib/api';
import { Shield, CreditCard, Bell, Key, Save, Loader2, Sparkles, Tag, User } from 'lucide-react';

export default function Profile() {
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<UserType | null>(null);
  const [displayName, setDisplayName] = useState('');

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const u = await api.getMe();
        setUser(u);
        setDisplayName(u.displayName || '');
      } catch (err) {
        console.error("Failed to fetch user", err);
      }
    };
    fetchUser();
  }, []);

  const handleSave = async () => {
    setLoading(true);
    try {
      const updated = await api.updateProfile({ displayName });
      setUser(updated);
    } catch (err) {
      console.error("Failed to save profile", err);
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-8 duration-700">
      <div className="flex items-center gap-6">
        <div className="w-24 h-24 rounded-3xl bg-blue-600 flex items-center justify-center text-3xl font-black text-white shadow-xl shadow-blue-500/20">
          {user.displayName?.charAt(0) || 'N'}
        </div>
        <div>
          <h2 className="text-2xl font-black text-slate-900">{user.displayName || 'Nexus 用户'}</h2>
          <p className="text-slate-500 font-medium">{user.email}</p>
          <div className="flex gap-2 mt-3">
            {['Internal Admin', 'AI Reviewer', 'Beta Tier'].map(tag => (
              <span key={tag} className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                <Tag size={10} />
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Settings Nav */}
        <div className="space-y-1">
          {[
            { label: '常规设置', icon: User, active: true },
            { label: '安全', icon: Shield },
            { label: '账单', icon: CreditCard },
            { label: '通知', icon: Bell },
            { label: 'API 密钥', icon: Key }
          ].map((item) => (
            <button 
              key={item.label}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                item.active 
                  ? 'bg-white text-blue-600 shadow-sm border border-slate-100' 
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <h3 className="font-bold text-slate-800 uppercase tracking-widest text-xs">个人信息</h3>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">显示名称</label>
                  <input 
                    type="text" 
                    className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Nexus ID</label>
                  <input 
                    type="text" 
                    disabled
                    className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl text-sm opacity-50 cursor-not-allowed font-mono"
                    value={user.id.substring(0, 12) + '...'}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">电子邮箱</label>
                <input 
                  type="email" 
                  disabled
                  className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl text-sm opacity-50 cursor-not-allowed font-medium"
                  value={user.email}
                />
              </div>
            </div>

            <div className="pt-6 border-t border-slate-50 flex justify-end">
              <button 
                onClick={handleSave}
                disabled={loading}
                className="flex items-center gap-2 px-8 py-3 bg-slate-900 text-white rounded-xl font-bold text-xs shadow-lg hover:bg-slate-800 transition-all active:scale-95 disabled:opacity-50"
              >
                {loading ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                {loading ? '正在保存...' : '保存更改'}
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-600 to-blue-700 p-8 rounded-3xl shadow-xl shadow-blue-500/20 text-white flex items-center justify-between overflow-hidden relative">
            <Sparkles className="absolute -right-4 -bottom-4 w-32 h-32 text-white/5 rotate-12" />
            <div className="relative z-10">
              <h4 className="text-xl font-black mb-2 italic">Pro 专业版订阅</h4>
              <p className="text-sm text-blue-100 font-medium">无限向量索引和优先 Gemini 响应时长。</p>
            </div>
            <button className="relative z-10 px-6 py-2.5 bg-white text-blue-700 rounded-xl font-black text-xs shadow-lg hover:shadow-xl transition-all active:scale-95">
              立即升级
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
