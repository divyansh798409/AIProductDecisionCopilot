import { useState } from 'react';
import { RecommendationCard } from '../components/RecommendationCard';
import { Filter, Search, Sparkles } from 'lucide-react';

const recommendations = [
  {
    title: 'Improve Onboarding Completion Rate',
    confidence: 'High' as const,
    impact: 'High Impact' as const,
    summary: 'Analysis shows 28% of users abandon onboarding at the profile setup step. Simplifying this step and adding progress indicators could significantly improve completion rates.',
    metrics: [
      { label: 'Potential Retention Gain', value: '+12.3%' },
      { label: 'Drop-off Reduction', value: '-8.2%' },
    ],
    reasoning: 'Our behavioral analysis identified that users spending more than 2 minutes on the profile setup page have a 73% higher likelihood of abandoning the flow. Time-series data shows this correlates with fields requiring manual data entry. Users who skip optional fields have 42% better retention at D7. Heat map analysis reveals users repeatedly clicking help icons, suggesting confusion about required information.',
    affectedSegment: 'New sign-ups from organic channels (42% of total), aged 25-35, primarily mobile users (68%). This segment represents approximately 3,200 users per month with an estimated LTV of $840 per converted user.',
    experimentPlan: 'Run A/B test with variant showing only 3 essential fields initially, adding a "Complete later" option. Add a progress bar and contextual help tooltips. Target 50/50 split over 2 weeks with 5,000 users minimum per variant.',
    status: 'New' as const,
    evidenceData: [
      { week: 'W1', value: 72 },
      { week: 'W2', value: 70 },
      { week: 'W3', value: 68 },
      { week: 'W4', value: 72 },
      { week: 'W5', value: 69 },
      { week: 'W6', value: 65 },
    ],
    dataSources: ['User Analytics', 'Funnel Tracking', 'Heatmap Data', 'Session Recordings'],
    confidenceBreakdown: [
      { factor: 'Data Quality', score: 92 },
      { factor: 'Sample Size', score: 88 },
      { factor: 'Pattern Consistency', score: 85 },
      { factor: 'Historical Accuracy', score: 82 },
    ],
  },
  {
    title: 'Increase Dashboard Widget Engagement',
    confidence: 'High' as const,
    impact: 'Moderate' as const,
    summary: 'Power users engage with customizable widgets 3.2x more than basic dashboard viewers. Promoting widget customization could improve daily active usage by 18%.',
    metrics: [
      { label: 'DAU Increase', value: '+18.4%' },
      { label: 'Session Duration', value: '+24 min' },
    ],
    reasoning: 'Cohort analysis reveals that users who customize at least one widget within their first week show 85% higher retention at D30. Session duration increases by an average of 24 minutes for widget users. Cross-feature analysis indicates widget engagement is a leading indicator of premium plan upgrades (42% correlation).',
    affectedSegment: 'Active users on free and starter plans (58% of base), desktop-primary users who log in 3+ times per week. Estimated 8,400 users in this segment with upgrade potential.',
    experimentPlan: 'Show guided widget setup tour to 50% of users on their 3rd login. Include video tutorial and pre-configured templates. Track widget adoption rate, time to first customization, and D30 retention impact.',
    status: 'In Progress' as const,
    evidenceData: [
      { week: 'W1', value: 45 },
      { week: 'W2', value: 48 },
      { week: 'W3', value: 52 },
      { week: 'W4', value: 55 },
      { week: 'W5', value: 58 },
      { week: 'W6', value: 62 },
    ],
    dataSources: ['Feature Usage', 'Cohort Analysis', 'Upgrade Metrics'],
    confidenceBreakdown: [
      { factor: 'Data Quality', score: 90 },
      { factor: 'Sample Size', score: 85 },
      { factor: 'Pattern Consistency', score: 88 },
      { factor: 'Historical Accuracy', score: 87 },
    ],
  },
  {
    title: 'Reduce Churn in Enterprise Segment',
    confidence: 'Medium' as const,
    impact: 'High Impact' as const,
    summary: 'Enterprise accounts with <5 active collaborators show 2.8x higher churn risk. Proactive outreach and collaboration feature promotion could reduce enterprise churn by 15%.',
    metrics: [
      { label: 'Enterprise Churn Reduction', value: '-15.1%' },
      { label: 'Team Collaboration', value: '+32%' },
    ],
    reasoning: 'Machine learning model analyzing 18 months of enterprise account data identified team collaboration as the strongest predictor of account health (p < 0.001). Accounts with low collaboration scores show declining usage patterns 45 days before churn events. Integration usage correlates negatively with churn (r = -0.68).',
    affectedSegment: 'Enterprise accounts (team size 10+) with 1-4 active users in the past 30 days. Currently 127 accounts at risk, representing $2.1M in annual recurring revenue.',
    experimentPlan: 'Implement automated health score alerts for CSM team when collaboration drops below threshold. Test personalized email campaign highlighting collaboration features with ROI case studies. Measure team expansion rate and 90-day retention.',
    status: 'New' as const,
    evidenceData: [
      { week: 'W1', value: 88 },
      { week: 'W2', value: 85 },
      { week: 'W3', value: 82 },
      { week: 'W4', value: 78 },
      { week: 'W5', value: 75 },
      { week: 'W6', value: 72 },
    ],
    dataSources: ['Enterprise Analytics', 'Churn Prediction Model', 'Collaboration Metrics'],
    confidenceBreakdown: [
      { factor: 'Data Quality', score: 78 },
      { factor: 'Sample Size', score: 72 },
      { factor: 'Pattern Consistency', score: 80 },
      { factor: 'Historical Accuracy', score: 75 },
    ],
  },
  {
    title: 'Optimize Mobile App Push Notification Timing',
    confidence: 'High' as const,
    impact: 'Moderate' as const,
    summary: 'Push notifications sent during user-specific high-engagement windows show 2.1x better open rates and lead to 34% longer session durations.',
    metrics: [
      { label: 'Open Rate Increase', value: '+68%' },
      { label: 'Session Duration', value: '+34%' },
    ],
    reasoning: 'Time-series analysis of 50,000+ push notification events reveals strong temporal patterns in user engagement. Individual user activity shows consistent weekly patterns. Machine learning model can predict optimal send time with 78% accuracy. Current one-size-fits-all approach achieves only 12% open rate vs 28% for personalized timing.',
    affectedSegment: 'Mobile app users with notifications enabled (14,200 users, 31% of mobile base). Focus on users with established usage patterns (30+ days since signup).',
    experimentPlan: 'Deploy ML-based personalized timing for 50% of mobile users. Compare open rates, click-through rates, and resulting session metrics against control group using current fixed schedule. Run for 3 weeks to capture full behavioral cycle.',
    status: 'Implemented' as const,
    evidenceData: [
      { week: 'W1', value: 12 },
      { week: 'W2', value: 15 },
      { week: 'W3', value: 18 },
      { week: 'W4', value: 22 },
      { week: 'W5', value: 25 },
      { week: 'W6', value: 28 },
    ],
    dataSources: ['Push Analytics', 'ML Timing Model', 'Session Data'],
    confidenceBreakdown: [
      { factor: 'Data Quality', score: 95 },
      { factor: 'Sample Size', score: 92 },
      { factor: 'Pattern Consistency', score: 90 },
      { factor: 'Historical Accuracy', score: 88 },
    ],
  },
  {
    title: 'Introduce Feature Discovery Prompts',
    confidence: 'Medium' as const,
    impact: 'Moderate' as const,
    summary: 'Users discovering advanced analytics features within first 14 days have 56% better long-term retention. Contextual prompts could accelerate feature discovery.',
    metrics: [
      { label: 'Feature Discovery Time', value: '-9 days' },
      { label: 'D30 Retention', value: '+11.2%' },
    ],
    reasoning: 'Feature usage mining shows advanced analytics features have <15% adoption despite being highly correlated with retention and upgrade rates. User interviews indicate lack of awareness rather than lack of interest. Path analysis shows users who discover features through in-app prompts have 2.3x higher sustained usage vs. those who find features independently.',
    affectedSegment: 'Users in days 3-10 of lifecycle who have not accessed advanced analytics (approximately 1,800 active users at any given time). Primarily professional plan subscribers.',
    experimentPlan: 'Test contextual tooltips appearing when users complete related basic actions. A: tooltip only, B: tooltip + video, C: control. Measure feature adoption rate within 7 days, sustained usage at 30 days, and correlation with plan upgrades.',
    status: 'New' as const,
    evidenceData: [
      { week: 'W1', value: 14 },
      { week: 'W2', value: 16 },
      { week: 'W3', value: 15 },
      { week: 'W4', value: 18 },
      { week: 'W5', value: 20 },
      { week: 'W6', value: 22 },
    ],
    dataSources: ['Feature Analytics', 'User Journey Mapping', 'Retention Analysis'],
    confidenceBreakdown: [
      { factor: 'Data Quality', score: 75 },
      { factor: 'Sample Size', score: 80 },
      { factor: 'Pattern Consistency', score: 72 },
      { factor: 'Historical Accuracy', score: 78 },
    ],
  },
];

export function AIRecommendations() {
  const [filter, setFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredRecommendations = recommendations.filter(rec => {
    const matchesFilter = filter === 'all' || rec.confidence.toLowerCase() === filter;
    const matchesSearch = rec.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         rec.summary.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="p-8 max-w-[1400px] mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">AI-Powered Recommendations</h1>
            <p className="text-sm text-gray-600">Intelligent, data-driven insights to improve product performance</p>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="flex items-center gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search recommendations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>

        <div className="flex items-center gap-2 bg-white border border-gray-300 rounded-xl p-1 shadow-sm">
          <Filter className="w-4 h-4 text-gray-500 ml-2" />
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              filter === 'all' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('high')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              filter === 'high' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            High
          </button>
          <button
            onClick={() => setFilter('medium')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              filter === 'medium' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Medium
          </button>
          <button
            onClick={() => setFilter('low')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              filter === 'low' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Low
          </button>
        </div>
      </div>

      {/* Recommendations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredRecommendations.map((rec, index) => (
          <RecommendationCard
            key={index}
            {...rec}
            onMarkActioned={() => console.log('Marked as actioned:', rec.title)}
          />
        ))}
      </div>

      {filteredRecommendations.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-gray-400" />
          </div>
          <p className="text-gray-600">No recommendations match your filters</p>
        </div>
      )}
    </div>
  );
}
