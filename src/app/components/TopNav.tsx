import { useState } from 'react';
import { ChevronDown, Calendar, Sparkles, User, Eye } from 'lucide-react';
import { useExplainability } from '../context/ExplainabilityContext';

export function TopNav() {
  const [selectedTenant, setSelectedTenant] = useState('Acme Corp');
  const [dateRange, setDateRange] = useState('Last 30 days');
  const { explainabilityMode, toggleExplainabilityMode } = useExplainability();

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-3.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Tenant Selector */}
          <div className="relative">
            <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <span>{selectedTenant}</span>
              <ChevronDown className="w-4 h-4 text-gray-500" />
            </button>
          </div>

          {/* Date Range Picker */}
          <div className="relative">
            <button className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Calendar className="w-4 h-4 text-gray-500" />
              <span>{dateRange}</span>
              <ChevronDown className="w-4 h-4 text-gray-500" />
            </button>
          </div>

          {/* Explainability Mode Toggle */}
          <div className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-300 rounded-lg">
            <Eye className="w-4 h-4 text-gray-500" />
            <span className="text-sm text-gray-700">Explainability Mode</span>
            <label className="relative inline-flex items-center cursor-pointer ml-2">
              <input 
                type="checkbox" 
                className="sr-only peer" 
                checked={explainabilityMode}
                onChange={toggleExplainabilityMode}
              />
              <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
            </label>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Generate Insights Button */}
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-indigo-700 rounded-lg hover:from-indigo-700 hover:to-indigo-800 transition-all shadow-sm">
            <Sparkles className="w-4 h-4" />
            Generate Insights
          </button>

          {/* User Avatar */}
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-sm font-medium cursor-pointer hover:shadow-md transition-shadow">
            <User className="w-5 h-5" />
          </div>
        </div>
      </div>
    </header>
  );
}