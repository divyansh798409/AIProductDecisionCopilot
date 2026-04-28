import { TrendingUp, TrendingDown, Minus, ArrowUp, ArrowDown } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { useExplainability } from '../context/ExplainabilityContext';

interface KPICardProps {
  title: string;
  value: string;
  change: number;
  trend: 'up' | 'down' | 'neutral';
  sparklineData: number[];
  dataSource?: string;
}

export function KPICard({ title, value, change, trend, sparklineData, dataSource }: KPICardProps) {
  const { explainabilityMode } = useExplainability();
  const trendColor = trend === 'up' ? 'text-green-600' : trend === 'down' ? 'text-red-600' : 'text-amber-600';
  const trendBgColor = trend === 'up' ? 'bg-green-50' : trend === 'down' ? 'bg-red-50' : 'bg-amber-50';
  const lineColor = trend === 'up' ? '#16a34a' : trend === 'down' ? '#dc2626' : '#d97706';
  
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
  const ArrowIcon = change > 0 ? ArrowUp : ArrowDown;

  const chartData = sparklineData.map((value, index) => ({ value, index }));

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-xl hover:border-indigo-200 transition-all group relative overflow-hidden">
      {/* Subtle gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/0 to-purple-50/0 group-hover:from-indigo-50/30 group-hover:to-purple-50/30 transition-all pointer-events-none" />
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-sm font-medium text-gray-600">{title}</h3>
          <div className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold ${trendBgColor} ${trendColor} shadow-sm`}>
            <ArrowIcon className="w-3.5 h-3.5" />
            {Math.abs(change)}%
          </div>
        </div>
        
        <div className="mb-4">
          <p className="text-3xl font-bold text-gray-900 tracking-tight">{value}</p>
          <p className="text-xs text-gray-500 mt-1">vs previous period</p>
        </div>

        {/* Enhanced Sparkline */}
        <div className="h-16 -mx-2 mb-3">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <defs>
                <linearGradient id={`gradient-${title}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={lineColor} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={lineColor} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke={lineColor} 
                strokeWidth={2.5}
                dot={false}
                fill={`url(#gradient-${title})`}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Performance Indicator */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <TrendIcon className={`w-4 h-4 ${trendColor}`} />
            <span className="text-xs font-medium text-gray-600">
              {trend === 'up' ? 'Improving' : trend === 'down' ? 'Declining' : 'Stable'}
            </span>
          </div>
          {explainabilityMode && dataSource && (
            <span className="text-xs text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md font-medium">
              {dataSource}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
