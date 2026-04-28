import { useState } from 'react';
import { Users, AlertCircle, CheckCircle, AlertTriangle, ChevronDown, ChevronUp, TrendingUp } from 'lucide-react';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from 'recharts';
import { useExplainability } from '../context/ExplainabilityContext';

interface ClusterCardProps {
  name: string;
  description: string;
  userPercentage: number;
  riskLevel: 'High' | 'Medium' | 'Low';
  engagementScore: number;
  metrics: { category: string; score: number }[];
  detailedInsight?: string;
  keyBehaviors?: string[];
}

export function ClusterCard({ 
  name, 
  description, 
  userPercentage, 
  riskLevel, 
  engagementScore, 
  metrics,
  detailedInsight,
  keyBehaviors = [],
}: ClusterCardProps) {
  const [showDetails, setShowDetails] = useState(false);
  const { explainabilityMode } = useExplainability();
  
  const riskColor = riskLevel === 'High' ? 'text-red-600 bg-red-50 border-red-200' : riskLevel === 'Medium' ? 'text-amber-600 bg-amber-50 border-amber-200' : 'text-green-600 bg-green-50 border-green-200';
  const RiskIcon = riskLevel === 'High' ? AlertCircle : riskLevel === 'Medium' ? AlertTriangle : CheckCircle;

  const radarData = metrics.map(m => ({ category: m.category, value: m.score }));

  // Dynamic gradient based on engagement score
  const gradientColor = engagementScore >= 70 
    ? 'from-green-500 to-emerald-600' 
    : engagementScore >= 50 
    ? 'from-blue-500 to-cyan-600' 
    : 'from-amber-500 to-orange-600';

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-xl hover:border-indigo-200 transition-all group relative overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 to-cyan-50/30 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start gap-3">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradientColor} flex items-center justify-center shadow-lg`}>
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{name}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
            </div>
          </div>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-3 border border-gray-200">
            <p className="text-xs text-gray-600 mb-1 font-medium">Users</p>
            <p className="text-2xl font-bold text-gray-900">{userPercentage}%</p>
          </div>
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-3 border border-gray-200">
            <p className="text-xs text-gray-600 mb-1 font-medium">Risk Level</p>
            <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold border ${riskColor}`}>
              <RiskIcon className="w-3 h-3" />
              {riskLevel}
            </div>
          </div>
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-3 border border-gray-200">
            <p className="text-xs text-gray-600 mb-1 font-medium">Engagement</p>
            <p className="text-2xl font-bold text-gray-900">{engagementScore}<span className="text-sm text-gray-600">/100</span></p>
          </div>
        </div>

        {/* Engagement Score Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-gray-600">Engagement Level</span>
            <span className="text-xs font-semibold text-gray-900">{engagementScore}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r ${gradientColor} rounded-full transition-all duration-1000`}
              style={{ width: `${engagementScore}%` }}
            />
          </div>
        </div>

        {/* Radar Chart */}
        <div className="h-56 mb-4 bg-gradient-to-br from-gray-50 to-white rounded-xl p-3 border border-gray-100">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radarData}>
              <PolarGrid stroke="#e5e7eb" />
              <PolarAngleAxis dataKey="category" tick={{ fill: '#6b7280', fontSize: 11 }} />
              <Radar 
                name="Score" 
                dataKey="value" 
                stroke="#6366f1" 
                fill="#6366f1" 
                fillOpacity={0.4}
                strokeWidth={2}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Key Behaviors (Explainability Mode) */}
        {explainabilityMode && keyBehaviors.length > 0 && (
          <div className="mb-4 p-3 bg-indigo-50 rounded-xl border border-indigo-100">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-indigo-600" />
              <p className="text-xs font-semibold text-indigo-900">Key Behavioral Patterns</p>
            </div>
            <div className="space-y-1">
              {keyBehaviors.map((behavior, idx) => (
                <p key={idx} className="text-xs text-gray-700 flex items-start gap-2">
                  <span className="text-indigo-500 mt-0.5">•</span>
                  <span>{behavior}</span>
                </p>
              ))}
            </div>
          </div>
        )}

        {/* Expandable Detailed Insight */}
        {detailedInsight && (
          <>
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="w-full flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl hover:from-indigo-50 hover:to-purple-50 transition-all border border-gray-200 hover:border-indigo-200 mb-2"
            >
              <span className="text-sm font-semibold text-gray-800">Detailed Insights</span>
              {showDetails ? <ChevronUp className="w-4 h-4 text-gray-600" /> : <ChevronDown className="w-4 h-4 text-gray-600" />}
            </button>
            {showDetails && (
              <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 animate-in slide-in-from-top-2 duration-200">
                <p className="text-sm text-gray-800 leading-relaxed">{detailedInsight}</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
