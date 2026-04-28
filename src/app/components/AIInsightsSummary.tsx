import { Sparkles, TrendingUp, AlertTriangle, Target, Activity } from 'lucide-react';

interface AIInsightsSummaryProps {
  totalRecommendations: number;
  highRiskSegments: number;
  estimatedRevenueImpact: string;
  aiConfidenceScore: number;
  modelStatus: 'Active' | 'Training' | 'Inactive';
}

export function AIInsightsSummary({
  totalRecommendations,
  highRiskSegments,
  estimatedRevenueImpact,
  aiConfidenceScore,
  modelStatus,
}: AIInsightsSummaryProps) {
  return (
    <div className="bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 rounded-2xl border border-indigo-100 p-8 mb-8 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-200/20 to-purple-200/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-blue-200/20 to-cyan-200/20 rounded-full blur-3xl" />
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">AI Decision Intelligence</h2>
                <p className="text-sm text-gray-600">Real-time insights and recommendations</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white/80 backdrop-blur-sm rounded-full border border-green-200 shadow-sm">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-medium text-green-700">AI Model {modelStatus}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Total Recommendations */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-indigo-600" />
              </div>
              <p className="text-sm font-medium text-gray-600">AI Recommendations</p>
            </div>
            <p className="text-3xl font-semibold text-gray-900 mb-1">{totalRecommendations}</p>
            <p className="text-xs text-green-600 font-medium">+3 this week</p>
          </div>

          {/* High Risk Segments */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
              </div>
              <p className="text-sm font-medium text-gray-600">High-Risk Segments</p>
            </div>
            <p className="text-3xl font-semibold text-gray-900 mb-1">{highRiskSegments}</p>
            <p className="text-xs text-amber-600 font-medium">Requires attention</p>
          </div>

          {/* Revenue Impact */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-sm font-medium text-gray-600">Est. Revenue Impact</p>
            </div>
            <p className="text-3xl font-semibold text-gray-900 mb-1">{estimatedRevenueImpact}</p>
            <p className="text-xs text-green-600 font-medium">If implemented</p>
          </div>

          {/* AI Confidence */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                <Target className="w-5 h-5 text-purple-600" />
              </div>
              <p className="text-sm font-medium text-gray-600">AI Confidence Score</p>
            </div>
            <div className="flex items-end gap-3 mb-2">
              <p className="text-3xl font-semibold text-gray-900">{aiConfidenceScore}%</p>
              <span className="text-xs font-medium text-purple-600 bg-purple-50 px-2 py-1 rounded-full mb-1">Excellent</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full transition-all duration-1000"
                style={{ width: `${aiConfidenceScore}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
