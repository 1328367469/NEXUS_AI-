import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Database, 
  Search, 
  FileText, 
  Briefcase, 
  Compass, 
  MessageSquare, 
  BarChart3, 
  Settings,
  LogOut,
  User,
  ShieldCheck,
  Users
} from 'lucide-react';
import { api, User as UserType } from '../lib/api';

interface LayoutProps {
  children: React.ReactNode;
  activePath: string;
}

export default function Layout({ children, activePath }: LayoutProps) {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState<UserType | null>(null);

  useEffect(() => {
    api.getMe().then(setCurrentUser).catch(() => api.logout());
  }, []);

  const handleLogout = async () => {
    api.logout();
    navigate('/login');
    window.location.reload();
  };

  const navItems = [
    { label: '仪表盘', icon: LayoutDashboard, path: '/' },
    { label: '知识库管理', icon: Database, path: '/knowledge', group: '知识与 AI' },
    { label: '语义检索', icon: Search, path: '/search' },
    { label: '简历透视', icon: FileText, path: '/talent/resume', group: '人才套件' },
    { label: '人才矩阵', icon: Users, path: '/talent/matrix' },
    { label: 'JD 分析匹配', icon: Briefcase, path: '/talent/jd' },
    { label: '职业规划', icon: Compass, path: '/talent/career' },
    { label: '面试引擎', icon: MessageSquare, path: '/evaluation/interview', group: '评估中心' },
    { label: '报告生成', icon: BarChart3, path: '/evaluation/reports' },
    { label: '题库管理', icon: Settings, path: '/evaluation/bank' },
    { label: '个人设置', icon: User, path: '/profile', group: '账号' },
  ];

  return (
    <div className="flex h-screen w-full overflow-hidden font-sans text-slate-800 bg-[#f8fafc]" id="app-container">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0f172a] text-slate-300 flex flex-col h-full shrink-0" id="sidebar">
        <div className="p-6 flex items-center gap-3 border-b border-slate-800" id="sidebar-header">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center font-bold text-white">N</div>
          <span className="text-lg font-semibold text-white tracking-tight">NEXUS_AI Admin</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto" id="sidebar-nav">
          {navItems.map((item, idx) => {
            const showGroup = item.group && (idx === 0 || navItems[idx - 1].group !== item.group);
            return (
              <React.Fragment key={item.path}>
                {showGroup && (
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 mt-4 px-2">
                    {item.group}
                  </div>
                )}
                <NavLink
                  to={item.path}
                  className={({ isActive }) => 
                    `flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                      isActive 
                        ? 'bg-blue-600 text-white' 
                        : 'hover:bg-slate-800 text-slate-400'
                    }`
                  }
                >
                  <item.icon size={18} />
                  <span>{item.label}</span>
                </NavLink>
              </React.Fragment>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800 mt-auto" id="sidebar-footer">
          <div className="flex items-center justify-between gap-3 px-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">
                <User size={16} className="text-slate-400" />
              </div>
              <div className="text-xs truncate max-w-[120px]">
                <p className="text-white font-medium truncate">{currentUser?.displayName || 'User'}</p>
                <p className="text-slate-500 truncate">{currentUser?.email || 'nexus-root@internal'}</p>
              </div>
            </div>
            <button 
              onClick={handleLogout}
              className="p-1.5 hover:bg-slate-800 rounded-md text-slate-500 hover:text-white transition-colors"
              title="Logout"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden" id="main-content">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
          <h1 className="text-xl font-semibold text-slate-900 capitalize">
            {navItems.find(i => i.path === activePath)?.label || 'Dashboard'}
          </h1>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1 bg-green-50 text-green-700 border border-green-200 rounded-full text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              向量数据库在线
            </div>
            <div className="flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-full text-xs font-medium">
              <ShieldCheck size={14} />
              AI 安全卫士已启用
            </div>
          </div>
        </header>

        {/* Viewport */}
        <div className="flex-1 overflow-y-auto p-6" id="view-viewport">
          {children}
        </div>
      </main>
    </div>
  );
}
