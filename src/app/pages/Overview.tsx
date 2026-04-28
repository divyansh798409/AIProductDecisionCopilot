import { KPICard } from '../components/KPICard';
import { AIInsightsSummary } from '../components/AIInsightsSummary';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useExplainability } from '../context/ExplainabilityContext';

const kpiData = [
  {
    title: 'Total Active Users',
    value: '24,582',
    change: 12.5,
    trend: 'up' as const,
    sparklineData: [20, 22, 21, 25, 28, 26, 30, 32, 29, 35],
    dataSource: 'User Analytics',
  },
  {
    title: 'Feature Adoption Rate',
    value: '68.3%',
    change: 8.2,
    trend: 'up' as const,
    sparklineData: [60, 62, 61, 63, 65, 66, 67, 68, 67, 68],
    dataSource: 'Feature Tracking',
  },
  {
    title: 'Drop-off Rate',
    value: '14.2%',
    change: -3.1,
    trend: 'up' as const,
    sparklineData: [18, 17, 16, 15, 15, 14, 14, 15, 14, 14],
    dataSource: 'Funnel Analytics',
  },
  {
    title: 'D7 Retention',
    value: '42.8%',
    change: 5.6,
    trend: 'up' as const,
    sparklineData: [38, 39, 40, 39, 41, 42, 41, 43, 42, 43],
    dataSource: 'Cohort Analysis',
  },
  {
    title: 'Churn Risk %',
    value: '8.4%',
    change: -2.3,
    trend: 'up' as const,
    sparklineData: [12, 11, 10, 10, 9, 9, 8, 9, 8, 8],
    dataSource: 'ML Predictions',
  },
];

const userGrowthData = [
  { month: 'Jan', users: 18500 },
  { month: 'Feb', users: 19200 },
  { month: 'Mar', users: 20100 },
  { month: 'Apr', users: 21300 },
  { month: 'May', users: 22100 },
  { month: 'Jun', users: 23400 },
  { month: 'Jul', users: 24582 },
];

const funnelData = [
  { stage: 'Sign Up', users: 10000, percentage: 100 },
  { stage: 'Onboarding', users: 8500, percentage: 85 },
  { stage: 'First Action', users: 7200, percentage: 72 },
  { stage: 'Feature Use', users: 5800, percentage: 58 },
  { stage: 'Active User', users: 4200, percentage: 42 },
];

const featureUsageData = [
  { feature: 'Dashboard', usage: 8542 },
  { feature: 'Analytics', usage: 6234 },
  { feature: 'Reports', usage: 5123 },
  { feature: 'Integrations', usage: 3421 },
  { feature: 'API Access', usage: 2156 },
  { feature: 'Exports', usage: 1834 },
];

const heatmapData = [
  { feature: 'Dashboard', Mon: 85, Tue: 88, Wed: 92, Thu: 87, Fri: 90, Sat: 45, Sun: 38 },
  { feature: 'Analytics', Mon: 72, Tue: 75, Wed: 78, Thu: 74, Fri: 76, Sat: 32, Sun: 28 },
  { feature: 'Reports', Mon: 65, Tue: 68, Wed: 71, Thu: 69, Fri: 72, Sat: 28, Sun: 22 },
  { feature: 'Integrations', Mon: 45, Tue: 48, Wed: 52, Thu: 49, Fri: 51, Sat: 18, Sun: 15 },
];

export function Overview() {
  const { explainabilityMode } = useExplainability();

  return (
    <div className="p-8 max-w-[1600px] mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Overview</h1>
        <p className="text-sm text-gray-600">AI-powered insights and key performance metrics</p>
      </div>

      {/* AI Insights Summary Section */}
      <AIInsightsSummary
        totalRecommendations={5}
        highRiskSegments={2}
        estimatedRevenueImpact="$2.4M"
        aiConfidenceScore={87}
        modelStatus="Active"
      />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-8">
        {kpiData.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>

      {explainabilityMode && (
        <div className="mb-8 p-4 bg-indigo-50 rounded-xl border border-indigo-200">
          <p className="text-sm text-indigo-900 font-medium">
            📊 Explainability Mode Active: Charts below are connected to AI recommendations
          </p>
        </div>
      )}

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* User Growth Chart */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">User Growth Over Time</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={userGrowthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 12 }} />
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
                  dataKey="users" 
                  stroke="#6366f1" 
                  strokeWidth={3}
                  dot={{ fill: '#6366f1', r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Funnel Chart */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Onboarding Funnel Drop-off</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={funnelData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis type="number" tick={{ fill: '#6b7280', fontSize: 12 }} />
                <YAxis dataKey="stage" type="category" tick={{ fill: '#6b7280', fontSize: 12 }} width={100} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                />
                <Bar dataKey="users" radius={[0, 8, 8, 0]}>
                  {funnelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={`hsl(${240 - index * 15}, 70%, ${60 - index * 5}%)`} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Feature Usage and Heatmap */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Feature Usage Comparison */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Feature Usage Comparison</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={featureUsageData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="feature" tick={{ fill: '#6b7280', fontSize: 12 }} angle={-45} textAnchor="end" height={80} />
                <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                />
                <Bar dataKey="usage" fill="#06b6d4" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Heatmap */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Feature Interaction Frequency</h2>
          <div className="space-y-3">
            {heatmapData.map((row, idx) => (
              <div key={idx}>
                <p className="text-xs font-medium text-gray-700 mb-2">{row.feature}</p>
                <div className="grid grid-cols-7 gap-2">
                  {(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const).map((day) => {
                    const value = row[day];
                    const intensity = value > 80 ? 'bg-indigo-600' : value > 60 ? 'bg-indigo-500' : value > 40 ? 'bg-indigo-400' : value > 20 ? 'bg-indigo-300' : 'bg-indigo-200';
                    return (
                      <div
                        key={day}
                        className={`h-12 rounded-lg ${intensity} flex items-center justify-center text-xs font-medium text-white transition-transform hover:scale-105 cursor-pointer`}
                        title={`${day}: ${value}%`}
                      >
                        {value}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}