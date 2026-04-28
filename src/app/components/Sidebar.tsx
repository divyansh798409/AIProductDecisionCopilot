import { NavLink } from 'react-router';
import { 
  LayoutDashboard, 
  BarChart3, 
  TrendingDown, 
  Users, 
  Sparkles, 
  GitBranch,
  Settings
} from 'lucide-react';

const navItems = [
  { path: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/funnel-analysis', label: 'Funnel Analysis', icon: TrendingDown },
  { path: '/user-segments', label: 'User Segments', icon: Users },
  { path: '/ai-recommendations', label: 'AI Recommendations', icon: Sparkles },
  { path: '/clusters-patterns', label: 'Clusters & Patterns', icon: GitBranch },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-semibold text-gray-900">AI Product Decision</h1>
            <p className="text-xs text-gray-500">Copilot</p>
          </div>
        </div>
      </div>
      
      <nav className="flex-1 p-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-600 font-medium'
                    : 'text-gray-700 hover:bg-gray-50'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
