import { useState } from 'react';
import { ChevronDown, ChevronUp, Sparkles, TrendingUp, Users, CheckCircle2, Database, BarChart3, Clock } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { useExplainability } from '../context/ExplainabilityContext';

interface RecommendationCardProps {
  title: string;
  confidence: 'High' | 'Medium' | 'Low';
  impact: 'High Impact' | 'Moderate' | 'Low';
  summary: string;
  metrics: { label: string; value: string }[];
  reasoning: string;
  affectedSegment: string;
  experimentPlan: string;
  status?: 'New' | 'In Progress' | 'Implemented';
  evidenceData?: { week: string; value: number }[];
  dataSources?: string[];
  confidenceBreakdown?: { factor: string; score: number }[];
  onMarkActioned?: () => void;
}

export function RecommendationCard({
  title,
  confidence,
  impact,
  summary,
  metrics,
  reasoning,
  affectedSegment,
  experimentPlan,
  status = 'New',
  evidenceData = [],
  dataSources = [],
  confidenceBreakdown = [],
  onMarkActioned,
}: RecommendationCardProps) {
  const [showReasoning, setShowReasoning] = useState(false);
  const [showSegment, setShowSegment] = useState(false);
  const [showEvidence, setShowEvidence] = useState(false);
  const { explainabilityMode } = useExplainability();

  const confidenceColor = confidence === 'High' ? 'bg-green-100 text-green-700 border-green-200' : confidence === 'Medium' ? 'bg-amber-100 text-amber-700 border-amber-200' : 'bg-gray-100 text-gray-700 border-gray-200';
  const impactColor = impact === 'High Impact' ? 'bg-indigo-100 text-indigo-700 border-indigo-200' : impact === 'Moderate' ? 'bg-blue-100 text-blue-700 border-blue-200' : 'bg-gray-100 text-gray-700 border-gray-200';
  const statusColor = status === 'New' ? 'bg-purple-100 text-purple-700' : status === 'In Progress' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700';

  return (
    <div className="bg-white rounded-2xl border-2 border-indigo-100 p-6 hover:shadow-2xl hover:border-indigo-200 transition-all relative overflow-hidden group">
      {/* AI Gradient Accent */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/40 via-purple-50/20 to-blue-50/40 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start gap-3 flex-1">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-600 to-indigo-700 flex items-center justify-center flex-shrink-0 shadow-lg">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
                <span className={`px-2 py-1 rounded-md text-xs font-semibold ${statusColor}`}>
                  {status}
                </span>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <span className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border ${confidenceColor} shadow-sm`}>
                  {confidence} Confidence
                </span>
                <span className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border ${impactColor} shadow-sm`}>
                  {impact}
                </span>
              </div>
            </div>
          </div>
        </div>

        <p className="text-sm text-gray-700 mb-4 leading-relaxed">{summary}</p>

        {/* Projected Metrics Impact */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          {metrics.map((metric, index) => (
            <div key={index} className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-4 border border-indigo-100 shadow-sm">
              <p className="text-xs text-gray-600 mb-1 font-medium">{metric.label}</p>
              <p className="text-xl font-bold text-indigo-900">{metric.value}</p>
            </div>
          ))}
        </div>

        {/* Explainability Mode: Confidence Breakdown */}
        {explainabilityMode && confidenceBreakdown.length > 0 && (
          <div className="mb-4 p-4 bg-purple-50 rounded-xl border border-purple-100">
            <div className="flex items-center gap-2 mb-3">
              <BarChart3 className="w-4 h-4 text-purple-600" />
              <p className="text-sm font-semibold text-purple-900">Confidence Breakdown</p>
            </div>
            <div className="space-y-2">
              {confidenceBreakdown.map((item, idx) => (
                <div key={idx}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-700">{item.factor}</span>
                    <span className="text-xs font-semibold text-gray-900">{item.score}%</span>
                  </div>
                  <div className="w-full bg-purple-100 rounded-full h-1.5">
                    <div
                      className="h-full bg-purple-600 rounded-full transition-all"
                      style={{ width: `${item.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Explainability Mode: Data Sources */}
        {explainabilityMode && dataSources.length > 0 && (
          <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-100">
            <div className="flex items-center gap-2 mb-2">
              <Database className="w-4 h-4 text-blue-600" />
              <p className="text-xs font-semibold text-blue-900">Data Sources Used</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {dataSources.map((source, idx) => (
                <span key={idx} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-md font-medium">
                  {source}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Expandable Sections */}
        <div className="space-y-2 mb-4">
          {/* Why This Recommendation */}
          <button
            onClick={() => setShowReasoning(!showReasoning)}
            className="w-full flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl hover:from-indigo-50 hover:to-purple-50 transition-all border border-gray-200 hover:border-indigo-200"
          >
            <span className="text-sm font-semibold text-gray-800">Why This Recommendation?</span>
            {showReasoning ? <ChevronUp className="w-4 h-4 text-gray-600" /> : <ChevronDown className="w-4 h-4 text-gray-600" />}
          </button>
          {showReasoning && (
            <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 animate-in slide-in-from-top-2 duration-200">
              <p className="text-sm text-gray-800 leading-relaxed">{reasoning}</p>
            </div>
          )}

          {/* Data Evidence */}
          {evidenceData.length > 0 && (
            <>
              <button
                onClick={() => setShowEvidence(!showEvidence)}
                className="w-full flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl hover:from-indigo-50 hover:to-purple-50 transition-all border border-gray-200 hover:border-indigo-200"
              >
                <span className="text-sm font-semibold text-gray-800">Data Evidence</span>
                {showEvidence ? <ChevronUp className="w-4 h-4 text-gray-600" /> : <ChevronDown className="w-4 h-4 text-gray-600" />}
              </button>
              {showEvidence && (
                <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100 animate-in slide-in-from-top-2 duration-200">
                  <div className="h-48 mb-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={evidenceData}>
                        <XAxis dataKey="week" tick={{ fill: '#4f46e5', fontSize: 11 }} />
                        <YAxis tick={{ fill: '#4f46e5', fontSize: 11 }} />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: '#fff', 
                            border: '1px solid #c7d2fe',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                        />
                        <Line type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={3} dot={{ fill: '#6366f1', r: 4 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  <p className="text-xs text-indigo-700 font-medium">Historical trend supporting this recommendation</p>
                </div>
              )}
            </>
          )}

          {/* Affected User Segment */}
          <button
            onClick={() => setShowSegment(!showSegment)}
            className="w-full flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl hover:from-indigo-50 hover:to-purple-50 transition-all border border-gray-200 hover:border-indigo-200"
          >
            <span className="text-sm font-semibold text-gray-800">Affected User Segment</span>
            {showSegment ? <ChevronUp className="w-4 h-4 text-gray-600" /> : <ChevronDown className="w-4 h-4 text-gray-600" />}
          </button>
          {showSegment && (
            <div className="p-4 bg-purple-50 rounded-xl border border-purple-100 animate-in slide-in-from-top-2 duration-200">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-4 h-4 text-purple-600" />
                <p className="text-sm font-semibold text-gray-900">Segment Details</p>
              </div>
              <p className="text-sm text-gray-800 leading-relaxed">{affectedSegment}</p>
            </div>
          )}
        </div>

        {/* Suggested Experiment Plan */}
        <div className="p-4 bg-gradient-to-r from-indigo-50 via-purple-50 to-blue-50 rounded-xl border border-indigo-200 mb-4 shadow-sm">
          <div className="flex items-start gap-2">
            <Clock className="w-4 h-4 text-indigo-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs font-semibold text-indigo-900 mb-1">Suggested A/B Experiment</p>
              <p className="text-sm text-gray-800">{experimentPlan}</p>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={onMarkActioned}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-xl hover:from-indigo-600 hover:to-purple-600 transition-all font-semibold text-sm shadow-lg hover:shadow-xl"
        >
          <CheckCircle2 className="w-4 h-4" />
          Mark as Actioned
        </button>
      </div>
    </div>
  );
}
