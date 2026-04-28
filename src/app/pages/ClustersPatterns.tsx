import { ClusterCard } from '../components/ClusterCard';
import { GitBranch } from 'lucide-react';

const clusters = [
  {
    name: 'Power Users',
    description: 'Highly engaged users with daily activity and extensive feature usage',
    userPercentage: 12,
    riskLevel: 'Low' as const,
    engagementScore: 92,
    metrics: [
      { category: 'Frequency', score: 95 },
      { category: 'Features', score: 88 },
      { category: 'Duration', score: 90 },
      { category: 'Collaboration', score: 85 },
      { category: 'Integration', score: 78 },
    ],
    detailedInsight: 'This segment demonstrates exceptional product engagement with an average of 5.2 sessions per day and utilization of 8+ features. They are primary advocates and have the highest NPS scores (72). Strong candidates for beta testing and feature feedback programs.',
    keyBehaviors: [
      'Daily login streaks averaging 23 days',
      'High collaboration with avg 4.3 team members',
      'Advanced feature adoption within first 2 weeks',
      'Strong integration usage (avg 3.2 integrations)',
    ],
  },
  {
    name: 'Weekly Regulars',
    description: 'Consistent users with predictable weekly engagement patterns',
    userPercentage: 28,
    riskLevel: 'Low' as const,
    engagementScore: 74,
    metrics: [
      { category: 'Frequency', score: 70 },
      { category: 'Features', score: 72 },
      { category: 'Duration', score: 68 },
      { category: 'Collaboration', score: 65 },
      { category: 'Integration', score: 55 },
    ],
    detailedInsight: 'Stable user segment with well-established weekly routines. They typically engage on specific days (Mon-Wed peak). Moderate feature adoption with focus on core functionality. Good expansion potential through targeted feature education.',
    keyBehaviors: [
      'Login 3-4 times per week on consistent days',
      'Primary usage of 3-4 core features',
      'Email notification engagement: 42%',
      'Limited mobile app usage (18% of sessions)',
    ],
  },
  {
    name: 'Sporadic Users',
    description: 'Irregular usage with long gaps between sessions',
    userPercentage: 35,
    riskLevel: 'Medium' as const,
    engagementScore: 48,
    metrics: [
      { category: 'Frequency', score: 42 },
      { category: 'Features', score: 48 },
      { category: 'Duration', score: 52 },
      { category: 'Collaboration', score: 38 },
      { category: 'Integration', score: 32 },
    ],
    detailedInsight: 'Largest segment with inconsistent engagement patterns. Average 8-12 day gaps between sessions. Often respond to email campaigns but struggle with habit formation. Key opportunity: implement re-engagement triggers and simplify core workflows.',
    keyBehaviors: [
      'Long gaps between sessions (8-12 days avg)',
      'Lower feature discovery rate',
      'Higher mobile-to-desktop ratio (60/40)',
      'Respond well to email campaigns (34% CTR)',
    ],
  },
  {
    name: 'Trial Explorers',
    description: 'New users in exploration phase, testing core features',
    userPercentage: 15,
    riskLevel: 'Medium' as const,
    engagementScore: 56,
    metrics: [
      { category: 'Frequency', score: 58 },
      { category: 'Features', score: 62 },
      { category: 'Duration', score: 48 },
      { category: 'Collaboration', score: 42 },
      { category: 'Integration', score: 28 },
    ],
    detailedInsight: 'Active trial users showing exploratory behavior. High feature sampling rate but shallow depth. Critical conversion window: days 7-14. Need guided onboarding improvements and clear value demonstration to convert to regular users.',
    keyBehaviors: [
      'High initial activity (first 3 days)',
      'Rapid feature sampling (5+ features tried)',
      'Limited repeat usage of same features',
      'Strong help documentation engagement',
    ],
  },
  {
    name: 'At-Risk Users',
    description: 'Declining engagement with warning signs of potential churn',
    userPercentage: 7,
    riskLevel: 'High' as const,
    engagementScore: 28,
    metrics: [
      { category: 'Frequency', score: 25 },
      { category: 'Features', score: 30 },
      { category: 'Duration', score: 22 },
      { category: 'Collaboration', score: 18 },
      { category: 'Integration', score: 15 },
    ],
    detailedInsight: 'Users showing declining engagement trajectory over past 30 days. Session frequency dropped 45% compared to their personal baseline. Urgent intervention needed: personalized outreach, value reinforcement, and friction point identification.',
    keyBehaviors: [
      'Declining session frequency (>40% drop)',
      'Shortened session duration',
      'Abandoned workflows mid-process',
      'No collaboration in 30+ days',
    ],
  },
  {
    name: 'Dormant Users',
    description: 'No activity in 30+ days, high churn probability',
    userPercentage: 3,
    riskLevel: 'High' as const,
    engagementScore: 8,
    metrics: [
      { category: 'Frequency', score: 5 },
      { category: 'Features', score: 8 },
      { category: 'Duration', score: 12 },
      { category: 'Collaboration', score: 8 },
      { category: 'Integration', score: 5 },
    ],
    detailedInsight: 'Inactive for 30+ days with no engagement signals. Historical data suggests 82% churn probability within 60 days. Recovery strategy: win-back campaigns, identify initial friction points, and offer re-onboarding with personalized support.',
    keyBehaviors: [
      'No logins in 30+ days',
      'Previous session was brief (<5 min)',
      'Low feature adoption historically',
      'Never completed onboarding fully',
    ],
  },
];

export function ClustersPatterns() {
  return (
    <div className="p-8 max-w-[1600px] mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center shadow-lg">
            <GitBranch className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">User Clusters & Behavioral Patterns</h1>
            <p className="text-sm text-gray-600">AI-identified user segments based on engagement and behavior patterns</p>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <p className="text-sm font-medium text-gray-600 mb-2">Total Clusters</p>
          <p className="text-3xl font-bold text-gray-900">{clusters.length}</p>
          <p className="text-xs text-gray-500 mt-1">AI-identified segments</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <p className="text-sm font-medium text-gray-600 mb-2">High Engagement</p>
          <p className="text-3xl font-bold text-green-600">
            {clusters.filter(c => c.riskLevel === 'Low').reduce((sum, c) => sum + c.userPercentage, 0)}%
          </p>
          <p className="text-xs text-green-600 mt-1 font-medium">Healthy users</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <p className="text-sm font-medium text-gray-600 mb-2">At Risk</p>
          <p className="text-3xl font-bold text-amber-600">
            {clusters.filter(c => c.riskLevel === 'Medium').reduce((sum, c) => sum + c.userPercentage, 0)}%
          </p>
          <p className="text-xs text-amber-600 mt-1 font-medium">Needs attention</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <p className="text-sm font-medium text-gray-600 mb-2">Critical</p>
          <p className="text-3xl font-bold text-red-600">
            {clusters.filter(c => c.riskLevel === 'High').reduce((sum, c) => sum + c.userPercentage, 0)}%
          </p>
          <p className="text-xs text-red-600 mt-1 font-medium">Urgent action</p>
        </div>
      </div>

      {/* Cluster Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {clusters.map((cluster, index) => (
          <ClusterCard key={index} {...cluster} />
        ))}
      </div>
    </div>
  );
}
