import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TrendingDown, AlertCircle } from 'lucide-react';

const mainFunnelData = [
  { stage: 'Landing Page Visit', users: 15000, percentage: 100, dropOff: 0 },
  { stage: 'Sign Up Started', users: 10500, percentage: 70, dropOff: 30 },
  { stage: 'Account Created', users: 8500, percentage: 57, dropOff: 13 },
  { stage: 'Onboarding Completed', users: 6800, percentage: 45, dropOff: 12 },
  { stage: 'First Feature Used', users: 5100, percentage: 34, dropOff: 11 },
  { stage: 'Active User (D7)', users: 3600, percentage: 24, dropOff: 10 },
];

const featureFunnelData = [
  { stage: 'Dashboard View', users: 8500, percentage: 100 },
  { stage: 'Analytics Opened', users: 6200, percentage: 73 },
  { stage: 'Report Created', users: 4100, percentage: 48 },
  { stage: 'Report Exported', users: 2850, percentage: 34 },
  { stage: 'Report Shared', users: 1820, percentage: 21 },
];

const conversionFunnelData = [
  { stage: 'Free Trial Start', users: 5000, percentage: 100 },
  { stage: 'Feature Exploration', users: 4200, percentage: 84 },
  { stage: 'Integration Added', users: 2800, percentage: 56 },
  { stage: 'Team Invited', users: 1900, percentage: 38 },
  { stage: 'Upgrade to Paid', users: 950, percentage: 19 },
];

const COLORS = ['#6366f1', '#8b5cf6', '#a855f7', '#c084fc', '#d8b4fe'];

export function FunnelAnalysis() {
  return (
    <div className="p-8 max-w-[1600px] mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Funnel Analysis</h1>
        <p className="text-sm text-gray-600">Track user progression and identify drop-off points</p>
      </div>

      {/* Key Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
              <TrendingDown className="w-5 h-5 text-red-600" />
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-1">Biggest Drop-off</p>
          <p className="text-xl font-semibold text-gray-900">Landing → Sign Up</p>
          <p className="text-sm text-red-600 mt-1">30% drop-off rate</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-amber-600" />
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-1">Critical Point</p>
          <p className="text-xl font-semibold text-gray-900">Onboarding Completion</p>
          <p className="text-sm text-amber-600 mt-1">12% drop-off rate</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
              <TrendingDown className="w-5 h-5 text-green-600" />
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-1">Overall Conversion</p>
          <p className="text-xl font-semibold text-gray-900">24% (Landing → Active)</p>
          <p className="text-sm text-green-600 mt-1">Above industry avg</p>
        </div>
      </div>

      {/* Main Funnel */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">User Acquisition Funnel</h2>
        <div className="space-y-3 mb-8">
          {mainFunnelData.map((step, index) => (
            <div key={index}>
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-sm font-medium text-gray-900">{step.stage}</p>
                  <p className="text-xs text-gray-500">{step.users.toLocaleString()} users</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900">{step.percentage}%</p>
                  {step.dropOff > 0 && (
                    <p className="text-xs text-red-600">-{step.dropOff}%</p>
                  )}
                </div>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full transition-all"
                  style={{ width: `${step.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Feature and Conversion Funnels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Feature Funnel */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Feature Adoption Funnel</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={featureFunnelData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis type="number" tick={{ fill: '#6b7280', fontSize: 12 }} />
                <YAxis dataKey="stage" type="category" tick={{ fill: '#6b7280', fontSize: 11 }} width={120} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                />
                <Bar dataKey="users" radius={[0, 8, 8, 0]}>
                  {featureFunnelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Conversion Funnel */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Trial to Paid Conversion</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={conversionFunnelData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis type="number" tick={{ fill: '#6b7280', fontSize: 12 }} />
                <YAxis dataKey="stage" type="category" tick={{ fill: '#6b7280', fontSize: 11 }} width={120} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                />
                <Bar dataKey="users" radius={[0, 8, 8, 0]}>
                  {conversionFunnelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
