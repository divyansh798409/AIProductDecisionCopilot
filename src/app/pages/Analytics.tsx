import { AreaChart, Area, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendingUp, Users, Clock, MousePointer } from 'lucide-react';

const sessionData = [
  { date: 'Jan 15', sessions: 4200, pageViews: 12500, avgDuration: 8.2 },
  { date: 'Jan 16', sessions: 4580, pageViews: 13200, avgDuration: 8.5 },
  { date: 'Jan 17', sessions: 4320, pageViews: 12800, avgDuration: 7.9 },
  { date: 'Jan 18', sessions: 4890, pageViews: 14100, avgDuration: 8.8 },
  { date: 'Jan 19', sessions: 5120, pageViews: 15200, avgDuration: 9.1 },
  { date: 'Jan 20', sessions: 3200, pageViews: 9500, avgDuration: 7.2 },
  { date: 'Jan 21', sessions: 2980, pageViews: 8900, avgDuration: 6.8 },
  { date: 'Jan 22', sessions: 5340, pageViews: 15800, avgDuration: 9.3 },
];

const cohortData = [
  { week: 'Week 1', retention: 100 },
  { week: 'Week 2', retention: 68 },
  { week: 'Week 3', retention: 52 },
  { week: 'Week 4', retention: 43 },
  { week: 'Week 5', retention: 38 },
  { week: 'Week 6', retention: 35 },
  { week: 'Week 7', retention: 33 },
  { week: 'Week 8', retention: 31 },
];

const deviceData = [
  { date: 'Jan 15', desktop: 2800, mobile: 1200, tablet: 200 },
  { date: 'Jan 16', desktop: 3100, mobile: 1300, tablet: 180 },
  { date: 'Jan 17', desktop: 2900, mobile: 1280, tablet: 140 },
  { date: 'Jan 18', desktop: 3200, mobile: 1480, tablet: 210 },
  { date: 'Jan 19', desktop: 3400, mobile: 1520, tablet: 200 },
  { date: 'Jan 20', desktop: 2100, mobile: 980, tablet: 120 },
  { date: 'Jan 21', desktop: 1980, mobile: 880, tablet: 120 },
  { date: 'Jan 22', desktop: 3500, mobile: 1640, tablet: 200 },
];

export function Analytics() {
  return (
    <div className="p-8 max-w-[1600px] mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Analytics</h1>
        <p className="text-sm text-gray-600">Deep dive into user behavior and engagement metrics</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
              <Users className="w-5 h-5 text-indigo-600" />
            </div>
            <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">+12%</span>
          </div>
          <p className="text-sm text-gray-600 mb-1">Total Sessions</p>
          <p className="text-2xl font-semibold text-gray-900">34,612</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
              <MousePointer className="w-5 h-5 text-purple-600" />
            </div>
            <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">+8%</span>
          </div>
          <p className="text-sm text-gray-600 mb-1">Page Views</p>
          <p className="text-2xl font-semibold text-gray-900">102,000</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-teal-100 flex items-center justify-center">
              <Clock className="w-5 h-5 text-teal-600" />
            </div>
            <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">+5%</span>
          </div>
          <p className="text-sm text-gray-600 mb-1">Avg Session Duration</p>
          <p className="text-2xl font-semibold text-gray-900">8.4 min</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-cyan-100 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-cyan-600" />
            </div>
            <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">+15%</span>
          </div>
          <p className="text-sm text-gray-600 mb-1">Conversion Rate</p>
          <p className="text-2xl font-semibold text-gray-900">4.8%</p>
        </div>
      </div>

      {/* Session & Page Views */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-8 hover:shadow-lg transition-shadow">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Session & Page View Trends</h2>
        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={sessionData}>
              <defs>
                <linearGradient id="colorSessions" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorPageViews" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" tick={{ fill: '#6b7280', fontSize: 12 }} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                }}
              />
              <Legend />
              <Area type="monotone" dataKey="sessions" stroke="#6366f1" fillOpacity={1} fill="url(#colorSessions)" />
              <Area type="monotone" dataKey="pageViews" stroke="#06b6d4" fillOpacity={1} fill="url(#colorPageViews)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Cohort Retention */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Cohort Retention Analysis</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={cohortData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="week" tick={{ fill: '#6b7280', fontSize: 12 }} />
                <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="retention" 
                  stroke="#8b5cf6" 
                  strokeWidth={3}
                  dot={{ fill: '#8b5cf6', r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Device Breakdown */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Device Usage Breakdown</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={deviceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" tick={{ fill: '#6b7280', fontSize: 12 }} />
                <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                />
                <Legend />
                <Area type="monotone" dataKey="desktop" stackId="1" stroke="#6366f1" fill="#6366f1" />
                <Area type="monotone" dataKey="mobile" stackId="1" stroke="#06b6d4" fill="#06b6d4" />
                <Area type="monotone" dataKey="tablet" stackId="1" stroke="#8b5cf6" fill="#8b5cf6" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}