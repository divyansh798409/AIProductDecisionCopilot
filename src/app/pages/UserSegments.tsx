import { Users, TrendingUp, Calendar, MapPin } from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const segmentByPlan = [
  { name: 'Free', value: 12400, color: '#94a3b8' },
  { name: 'Starter', value: 8200, color: '#6366f1' },
  { name: 'Professional', value: 3100, color: '#8b5cf6' },
  { name: 'Enterprise', value: 882, color: '#06b6d4' },
];

const segmentByIndustry = [
  { industry: 'Technology', users: 6800 },
  { industry: 'Finance', users: 4200 },
  { industry: 'Healthcare', users: 3800 },
  { industry: 'E-commerce', users: 3200 },
  { industry: 'Education', users: 2900 },
  { industry: 'Other', users: 3682 },
];

const segmentByEngagement = [
  { name: 'Highly Active', value: 3100, color: '#10b981' },
  { name: 'Active', value: 8900, color: '#6366f1' },
  { name: 'Moderate', value: 7200, color: '#f59e0b' },
  { name: 'Low', value: 4100, color: '#ef4444' },
  { name: 'Inactive', value: 1282, color: '#6b7280' },
];

const segmentByRegion = [
  { region: 'North America', users: 10200, growth: 12 },
  { region: 'Europe', users: 7800, growth: 18 },
  { region: 'Asia Pacific', users: 4200, growth: 24 },
  { region: 'Latin America', users: 1800, growth: 15 },
  { region: 'Middle East', users: 582, growth: 8 },
];

const segments = [
  {
    name: 'Enterprise Decision Makers',
    description: 'C-level executives and department heads at enterprise companies',
    userCount: 882,
    avgLTV: '$12,400',
    retention: 94,
    icon: Users,
    color: 'from-indigo-500 to-purple-600',
  },
  {
    name: 'Growth Stage Startups',
    description: 'Fast-growing startups with 50-200 employees',
    userCount: 3100,
    avgLTV: '$3,200',
    retention: 78,
    icon: TrendingUp,
    color: 'from-blue-500 to-cyan-600',
  },
  {
    name: 'Individual Professionals',
    description: 'Product managers, analysts, and individual contributors',
    userCount: 8200,
    avgLTV: '$480',
    retention: 62,
    icon: Calendar,
    color: 'from-purple-500 to-pink-600',
  },
  {
    name: 'Geographic Expansion Markets',
    description: 'Users from high-growth regions (APAC, LATAM)',
    userCount: 6000,
    avgLTV: '$840',
    retention: 68,
    icon: MapPin,
    color: 'from-teal-500 to-green-600',
  },
];

export function UserSegments() {
  return (
    <div className="p-8 max-w-[1600px] mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">User Segments</h1>
        <p className="text-sm text-gray-600">Understand your user base through strategic segmentation</p>
      </div>

      {/* Key Segments */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {segments.map((segment, index) => {
          const Icon = segment.icon;
          return (
            <div key={index} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${segment.color} flex items-center justify-center mb-4`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-sm font-semibold text-gray-900 mb-2">{segment.name}</h3>
              <p className="text-xs text-gray-600 mb-4 leading-relaxed">{segment.description}</p>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Users</span>
                  <span className="text-sm font-semibold text-gray-900">{segment.userCount.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Avg LTV</span>
                  <span className="text-sm font-semibold text-gray-900">{segment.avgLTV}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Retention</span>
                  <span className="text-sm font-semibold text-green-600">{segment.retention}%</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Plan Distribution */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Distribution by Plan</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={segmentByPlan}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {segmentByPlan.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Engagement Distribution */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Distribution by Engagement</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={segmentByEngagement}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {segmentByEngagement.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Industry and Regional Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Industry Breakdown */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Users by Industry</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={segmentByIndustry}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="industry" tick={{ fill: '#6b7280', fontSize: 11 }} angle={-45} textAnchor="end" height={80} />
                <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                />
                <Bar dataKey="users" fill="#6366f1" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Regional Growth */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Regional Distribution & Growth</h2>
          <div className="space-y-4">
            {segmentByRegion.map((region, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{region.region}</p>
                    <p className="text-xs text-gray-500">{region.users.toLocaleString()} users</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                      +{region.growth}%
                    </span>
                  </div>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full"
                    style={{ width: `${(region.users / 10200) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
