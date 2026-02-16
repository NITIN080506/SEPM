import React, { useState, useEffect, useMemo } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Activity, 
  Settings, 
  Briefcase, 
  Bell, 
  Search, 
  Menu, 
  X,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle2,
  AlertCircle,
  GitPullRequest,
  Code2,
  Calendar
} from 'lucide-react';

// --- Static Data ---

const MOCK_TEAM = [
  { id: 1, name: 'Alex Chen', role: 'Senior Frontend', avatar: 'AC', prs: 12, reviews: 28, efficiency: 94, churn: 2 },
  { id: 2, name: 'Sarah Miller', role: 'Backend Lead', avatar: 'SM', prs: 18, reviews: 45, efficiency: 98, churn: 1 },
  { id: 3, name: 'Jordan Taylor', role: 'Full Stack', avatar: 'JT', prs: 9, reviews: 15, efficiency: 87, churn: 5 },
  { id: 4, name: 'Mike Ross', role: 'DevOps', avatar: 'MR', prs: 5, reviews: 8, efficiency: 92, churn: 0 },
  { id: 5, name: 'Emily White', role: 'Frontend', avatar: 'EW', prs: 14, reviews: 12, efficiency: 89, churn: 3 },
];

const MOCK_PROJECTS = [
  { id: 1, name: 'Payment Gateway Revamp', status: 'On Track', progress: 75, deadline: '2023-11-15', teamSize: 4 },
  { id: 2, name: 'Mobile App V2', status: 'At Risk', progress: 45, deadline: '2023-12-01', teamSize: 6 },
  { id: 3, name: 'Internal Admin Tools', status: 'Completed', progress: 100, deadline: '2023-10-30', teamSize: 2 },
  { id: 4, name: 'AI Recommendation Engine', status: 'On Track', progress: 30, deadline: '2024-01-20', teamSize: 5 },
];

const MOCK_DORA_METRICS = [
  { id: 1, metric: 'Deployment Frequency', value: '4.2', unit: 'per day', trend: 'up', trendValue: '18', chartData: [2.1, 2.5, 3.0, 3.5, 3.8, 4.0, 4.2], icon: Activity },
  { id: 2, metric: 'Lead Time for Changes', value: '2.4', unit: 'days', trend: 'down', trendValue: '22', chartData: [4.5, 4.2, 3.8, 3.5, 3.0, 2.7, 2.4], icon: Clock },
  { id: 3, metric: 'Mean Time to Recovery', value: '45', unit: 'minutes', trend: 'down', trendValue: '35', chartData: [120, 105, 95, 85, 65, 50, 45], icon: AlertCircle },
  { id: 4, metric: 'Change Failure Rate', value: '8.5', unit: '%', trend: 'down', trendValue: '28', chartData: [15, 14, 12, 11, 10, 9, 8.5], icon: CheckCircle2 },
];

const MOCK_CODE_QUALITY = [
  { id: 1, metric: 'Code Coverage', value: '87', unit: '%', target: 90, trend: 'up', trendValue: '5', chartData: [72, 75, 78, 81, 84, 86, 87] },
  { id: 2, metric: 'Test Pass Rate', value: '98.5', unit: '%', target: 100, trend: 'up', trendValue: '1.2', chartData: [95, 96, 96.5, 97, 97.5, 98, 98.5] },
  { id: 3, metric: 'Critical Issues', value: '3', unit: 'issues', target: 0, trend: 'down', trendValue: '50', chartData: [12, 10, 8, 6, 5, 4, 3] },
  { id: 4, metric: 'Tech Debt Index', value: '24', unit: '/100', target: 15, trend: 'down', trendValue: '15', chartData: [45, 40, 36, 32, 28, 26, 24] },
  { id: 5, metric: 'Maintainability Index', value: '78.5', unit: '/100', target: 80, trend: 'up', trendValue: '8', chartData: [65, 68, 71, 74, 76, 77.5, 78.5] },
  { id: 6, metric: 'Bug Density', value: '1.2', unit: 'per KLOC', target: 1.0, trend: 'down', trendValue: '12', chartData: [2.5, 2.2, 2.0, 1.8, 1.5, 1.3, 1.2] },
];

const MOCK_SPRINT_CYCLE = {
  sprintNumber: 25,
  startDate: '2024-02-05',
  endDate: '2024-02-18',
  sprintGoal: 'Improve deployment frequency and reduce lead time for changes',
  totalStoryPoints: 89,
  completedPoints: 62,
  velocity: 85,
  week1: [
    { day: 'Monday', event: 'Sprint Planning', status: 'completed', attendees: 5, description: 'Plan sprint goals and backlog' },
    { day: 'Tuesday', event: 'Development Kickoff', status: 'completed', attendees: 5, description: 'Team codes and begins implementation' },
    { day: 'Wednesday', event: 'Code Review Sync', status: 'completed', attendees: 5, description: 'Peer reviews and feedback' },
    { day: 'Thursday', event: 'Testing Phase', status: 'completed', attendees: 5, description: 'QA and test execution' },
    { day: 'Friday', event: 'Demo & Showcase', status: 'completed', attendees: 6, description: 'Present work to stakeholders' },
  ],
  week2: [
    { day: 'Monday', event: 'Retrospective', status: 'completed', attendees: 5, description: 'Team reflects on sprint success' },
    { day: 'Tuesday', event: 'Refinement & Iterations', status: 'in-progress', attendees: 5, description: 'Fix issues and improve quality' },
    { day: 'Wednesday', event: 'Bug Fixes', status: 'in-progress', attendees: 4, description: 'Address critical issues' },
    { day: 'Thursday', event: 'Performance Tuning', status: 'in-progress', attendees: 3, description: 'Optimize code and features' },
    { day: 'Friday', event: 'Release to Production', status: 'pending', attendees: 5, description: 'Deploy features to live environment' },
  ],
  outputs: [
    { title: 'User Story: API Rate Limiting', points: 13, status: 'completed', contributor: 'Sarah Miller' },
    { title: 'Feature: Real-time Notifications', points: 21, status: 'in-progress', contributor: 'Alex Chen' },
    { title: 'Bug Fix: Dashboard Performance', points: 8, status: 'completed', contributor: 'Jordan Taylor' },
    { title: 'Tech Debt: Refactor Database Layer', points: 13, status: 'pending', contributor: 'Mike Ross' },
    { title: 'Enhancement: Search Optimization', points: 21, status: 'in-progress', contributor: 'Emily White' },
  ],
};

// --- Custom Chart Components (SVG) ---

const SimpleLineChart = ({ data, color = "#6366f1", height = 60 }) => {
  const { points, polyPath } = useMemo(() => {
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;
    
    const pts = data.map((val, index) => {
      const x = (index / (data.length - 1)) * 100;
      const y = 100 - ((val - min) / range) * 100;
      return `${x},${y}`;
    }).join(' ');
    
    return { points: pts, polyPath: `M0,100 L${pts} L100,100 Z` };
  }, [data]);

  return (
    <div className="w-full overflow-hidden" style={{ height: `${height}px` }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full overflow-visible">
        <polyline
          fill="none"
          stroke={color}
          strokeWidth="3"
          points={points}
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d={polyPath} fill={color} opacity="0.1" />
      </svg>
    </div>
  );
};

const SimpleBarChart = ({ data, labels, height = 200 }) => {
  const max = Math.max(...data);
  
  return (
    <div className="w-full flex items-end justify-between gap-2" style={{ height: `${height}px` }}>
      {data.map((val, i) => (
        <div key={i} className="flex flex-col items-center flex-1 group">
          <div className="relative w-full flex items-end justify-center h-full">
            <div 
              className="w-full max-w-[40px] bg-indigo-500 rounded-t-sm transition-all duration-500 group-hover:bg-indigo-600 relative"
              style={{ height: `${(val / max) * 100}%` }}
            >
              <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded shadow-lg transition-opacity whitespace-nowrap z-10 pointer-events-none">
                {val} pts
              </div>
            </div>
          </div>
          <span className="text-xs text-gray-500 mt-2 truncate w-full text-center">{labels[i]}</span>
        </div>
      ))}
    </div>
  );
};

const DonutChart = ({ percent, color = "text-indigo-600", size = 60 }) => {
  const circumference = 2 * Math.PI * 20; // r=20
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg className="transform -rotate-90 w-full h-full">
        <circle
          cx="50%"
          cy="50%"
          r="20"
          stroke="currentColor"
          strokeWidth="6"
          fill="transparent"
          className="text-gray-200"
        />
        <circle
          cx="50%"
          cy="50%"
          r="20"
          stroke="currentColor"
          strokeWidth="6"
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className={color}
        />
      </svg>
      <span className="absolute text-xs font-bold text-gray-700">{percent}%</span>
    </div>
  );
};

// --- Sub-Components ---

const MetricCard = ({ title, value, trend, trendValue, icon: Icon, chartData }) => (
  <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start mb-4">
      <div>
        <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
      </div>
      <div className={`p-2 rounded-lg ${trend === 'up' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
        <Icon size={20} />
      </div>
    </div>
    
    <div className="flex items-center mb-4">
      {trend === 'up' ? (
        <TrendingUp size={16} className="text-green-500 mr-1" />
      ) : (
        <TrendingDown size={16} className="text-red-500 mr-1" />
      )}
      <span className={`text-sm font-medium ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
        {trendValue}%
      </span>
      <span className="text-sm text-gray-400 ml-1">vs last month</span>
    </div>

    {chartData && (
      <div className="mt-2">
        <SimpleLineChart data={chartData} color={trend === 'up' ? '#10b981' : '#f43f5e'} />
      </div>
    )}
  </div>
);

const SidebarItem = ({ icon: Icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
      active 
        ? 'bg-indigo-50 text-indigo-700' 
        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
    }`}
  >
    <Icon size={20} />
    {label}
  </button>
);

const Header = ({ title }) => (
  <header className="flex items-center justify-between px-8 py-5 border-b border-gray-100 bg-white sticky top-0 z-20">
    <div className="flex items-center gap-4">
      <h1 className="text-xl font-bold text-gray-800">{title}</h1>
    </div>
    <div className="flex items-center gap-4">
      <div className="relative hidden md:block">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input 
          type="text" 
          placeholder="Search..." 
          className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent w-64"
        />
      </div>
      <button className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full">
        <Bell size={20} />
        <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
      </button>
      <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white text-sm font-bold cursor-pointer hover:bg-indigo-700 transition-colors">
        JD
      </div>
    </div>
  </header>
);

// --- Views ---

const DashboardView = () => {
  const [timeRange, setTimeRange] = useState('Last 30 Days');

  return (
    <div className="p-8 animate-fade-in space-y-8">
      {/* Date Filter & Actions */}
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold text-gray-700">Overview</h2>
        <div className="flex gap-2">
          {['Last 7 Days', 'Last 30 Days', 'Last Quarter'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 text-sm font-medium rounded-lg border transition-colors ${
                timeRange === range 
                  ? 'bg-indigo-600 text-white border-indigo-600' 
                  : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Top Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
          title="Sprint Velocity" 
          value="42 pts" 
          trend="up" 
          trendValue="12" 
          icon={Activity} 
          chartData={[30, 35, 32, 38, 40, 42, 45, 42]}
        />
        <MetricCard 
          title="Cycle Time" 
          value="1.8 days" 
          trend="down" 
          trendValue="8" 
          icon={Clock} 
          chartData={[2.5, 2.3, 2.1, 2.0, 1.9, 1.8, 1.8]}
        />
        <MetricCard 
          title="Bug Rate" 
          value="3.2%" 
          trend="down" 
          trendValue="15" 
          icon={AlertCircle} 
          chartData={[5, 4.8, 4.5, 4.2, 3.8, 3.5, 3.2]}
        />
        <MetricCard 
          title="PR Throughput" 
          value="158" 
          trend="up" 
          trendValue="5" 
          icon={GitPullRequest} 
          chartData={[120, 132, 125, 140, 145, 150, 158]}
        />
      </div>

      {/* Main Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Velocity Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-gray-800">Velocity History</h3>
            <div className="flex items-center gap-2">
              <span className="flex items-center text-xs text-gray-500">
                <span className="w-3 h-3 bg-indigo-500 rounded-sm mr-1"></span> Completed
              </span>
            </div>
          </div>
          <SimpleBarChart 
            data={[32, 38, 35, 42, 45, 40, 48, 52, 45, 49]} 
            labels={['Sprint 1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8', 'S9', 'Now']} 
          />
        </div>

        {/* Task Distribution */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col">
          <h3 className="font-bold text-gray-800 mb-6">Work Distribution</h3>
          <div className="flex-1 flex flex-col justify-center space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Code2 size={18} /></div>
                <div>
                  <p className="font-medium text-gray-900">Feature Work</p>
                  <p className="text-xs text-gray-500">New functionality</p>
                </div>
              </div>
              <DonutChart percent={65} color="text-blue-500" />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-50 text-amber-600 rounded-lg"><AlertCircle size={18} /></div>
                <div>
                  <p className="font-medium text-gray-900">Bug Fixes</p>
                  <p className="text-xs text-gray-500">Maintenance & Debt</p>
                </div>
              </div>
              <DonutChart percent={20} color="text-amber-500" />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-50 text-purple-600 rounded-lg"><Settings size={18} /></div>
                <div>
                  <p className="font-medium text-gray-900">Infrastructure</p>
                  <p className="text-xs text-gray-500">DevOps & Tooling</p>
                </div>
              </div>
              <DonutChart percent={15} color="text-purple-500" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const TeamView = () => (
  <div className="p-8 space-y-6">
    <div className="flex justify-between items-center">
      <h2 className="text-lg font-semibold text-gray-700">Team Performance</h2>
      <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
        Export Report
      </button>
    </div>

    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Member</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Role</th>
              <th className="px-6 py-4 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Efficiency</th>
              <th className="px-6 py-4 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">PRs Merged</th>
              <th className="px-6 py-4 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Reviews</th>
              <th className="px-6 py-4 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Code Churn</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {MOCK_TEAM.map((member) => (
              <tr key={member.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                      {member.avatar}
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">{member.name}</div>
                      <div className="text-xs text-gray-500">{member.role}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-50 text-blue-700">
                    {member.role.split(' ')[0]}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center justify-center">
                    <div className="w-24 bg-gray-200 rounded-full h-2.5 mr-2">
                      <div 
                        className={`h-2.5 rounded-full ${member.efficiency > 90 ? 'bg-green-500' : member.efficiency > 80 ? 'bg-yellow-500' : 'bg-red-500'}`} 
                        style={{ width: `${member.efficiency}%` }}
                      ></div>
                    </div>
                    <span className="text-xs font-medium text-gray-600">{member.efficiency}%</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-700 font-medium">
                  {member.prs}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-700 font-medium">
                  {member.reviews}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <span className={`text-sm font-medium ${member.churn > 3 ? 'text-red-500' : 'text-green-500'}`}>
                    {member.churn}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

const ProjectsView = () => (
  <div className="p-8 space-y-6">
    <div className="flex justify-between items-center">
      <h2 className="text-lg font-semibold text-gray-700">Active Projects</h2>
      <button className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
        <span>+ New Project</span>
      </button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {MOCK_PROJECTS.map((project) => (
        <div key={project.id} className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="font-bold text-gray-900 text-lg">{project.name}</h3>
              <p className="text-sm text-gray-500 mt-1 flex items-center gap-2">
                <Calendar size={14} /> Due: {project.deadline}
              </p>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
              project.status === 'On Track' ? 'bg-green-50 text-green-700' :
              project.status === 'At Risk' ? 'bg-red-50 text-red-700' :
              'bg-blue-50 text-blue-700'
            }`}>
              {project.status}
            </span>
          </div>
          
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Progress</span>
                <span className="font-medium text-gray-900">{project.progress}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-1000 ${
                    project.status === 'At Risk' ? 'bg-red-500' : 'bg-indigo-600'
                  }`}
                  style={{ width: `${project.progress}%` }}
                ></div>
              </div>
            </div>
            
            <div className="flex justify-between items-center pt-2 border-t border-gray-50">
              <div className="flex -space-x-2">
                {[...Array(project.teamSize)].map((_, i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-bold text-gray-500">
                    {i+1}
                  </div>
                ))}
              </div>
              <button className="text-sm text-indigo-600 hover:text-indigo-800 font-medium">View Details &rarr;</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const DORAMetricsView = () => {
  const [timeRange, setTimeRange] = useState('Last 30 Days');

  return (
    <div className="p-4 md:p-8 animate-fade-in space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-lg md:text-xl font-semibold text-gray-700">DORA Metrics</h2>
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {['Last 7 Days', 'Last 30 Days', 'Last Quarter'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-3 md:px-4 py-2 text-xs md:text-sm font-medium rounded-lg border transition-colors ${
                timeRange === range
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* DORA Metrics Grid - Responsive */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {MOCK_DORA_METRICS.map((item) => (
          <div key={item.id} className="bg-white p-4 md:p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <p className="text-xs md:text-sm font-medium text-gray-500 mb-1">{item.metric}</p>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900">{item.value}</h3>
                <p className="text-xs text-gray-400 mt-1">{item.unit}</p>
              </div>
              <div className={`p-2 rounded-lg ${item.trend === 'up' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                {item.trend === 'up' ? <TrendingUp size={18} /> : <TrendingDown size={18} />}
              </div>
            </div>

            <div className="flex items-center mb-4">
              {item.trend === 'up' ? (
                <TrendingUp size={14} className="text-green-500 mr-1" />
              ) : (
                <TrendingDown size={14} className="text-red-500 mr-1" />
              )}
              <span className={`text-xs md:text-sm font-medium ${item.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                {item.trendValue}%
              </span>
              <span className="text-xs text-gray-400 ml-1">vs last month</span>
            </div>

            <SimpleLineChart data={item.chartData} color={item.trend === 'up' ? '#10b981' : '#f43f5e'} height={50} />
          </div>
        ))}
      </div>

      {/* Detailed Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Deployment Frequency Breakdown */}
        <div className="bg-white p-4 md:p-6 rounded-xl border border-gray-100 shadow-sm cursor-pointer hover:shadow-md transition-shadow">
          <h3 className="font-bold text-gray-800 mb-6">Deployments by Environment</h3>
          <div className="space-y-4">
            {[
              { env: 'Production', count: 2.8, color: 'bg-indigo-500' },
              { env: 'Staging', count: 0.9, color: 'bg-blue-500' },
              { env: 'Development', count: 0.5, color: 'bg-purple-500' },
            ].map((item) => (
              <div key={item.env} className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1">
                  <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                  <span className="text-sm text-gray-600">{item.env}</span>
                </div>
                <span className="text-sm font-medium text-gray-900">{item.count} per day</span>
                <div className="w-20 bg-gray-200 rounded-full h-2 hidden sm:block">
                  <div className={`h-2 rounded-full ${item.color}`} style={{ width: `${(item.count / 2.8) * 100}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recovery Performance */}
        <div className="bg-white p-4 md:p-6 rounded-xl border border-gray-100 shadow-sm cursor-pointer hover:shadow-md transition-shadow">
          <h3 className="font-bold text-gray-800 mb-6">Incident Recovery Trend</h3>
          <div className="space-y-4">
            {[
              { severity: 'Critical', mttr: 15, percentage: 20 },
              { severity: 'High', mttr: 35, percentage: 45 },
              { severity: 'Medium', mttr: 90, percentage: 25 },
              { severity: 'Low', mttr: 240, percentage: 10 },
            ].map((item) => (
              <div key={item.severity} className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1">
                  <span className="text-sm text-gray-600">{item.severity}</span>
                </div>
                <span className="text-sm font-medium text-gray-900">{item.mttr} min</span>
                <div className="w-20 bg-gray-200 rounded-full h-2 hidden sm:block">
                  <div className="h-2 rounded-full bg-orange-500" style={{ width: `${item.percentage}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const CodeQualityView = () => {
  const [selectedMetric, setSelectedMetric] = useState('code-coverage');

  return (
    <div className="p-4 md:p-8 animate-fade-in space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-lg md:text-xl font-semibold text-gray-700">Code Quality Dashboard</h2>
        <button className="flex items-center gap-2 bg-indigo-600 text-white px-3 md:px-4 py-2 rounded-lg text-xs md:text-sm font-medium hover:bg-indigo-700 transition-colors w-full md:w-auto justify-center md:justify-start">
          <code className="text-white">Generate Report</code>
        </button>
      </div>

      {/* Quality Metrics Grid - Responsive */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {MOCK_CODE_QUALITY.map((item) => {
          const isOnTarget = item.value >= item.target;
          const percentage = (item.value / Math.max(item.target, 100)) * 100;

          return (
            <div key={item.id} className="bg-white p-4 md:p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <p className="text-xs md:text-sm font-medium text-gray-500 mb-2">{item.metric}</p>
                  <div className="flex items-baseline gap-1">
                    <h3 className="text-xl md:text-2xl font-bold text-gray-900">{item.value}</h3>
                    <span className="text-xs md:text-sm text-gray-400">{item.unit}</span>
                  </div>
                </div>
                <div className={`px-2 py-1 rounded-lg text-xs font-medium ${isOnTarget ? 'bg-green-50 text-green-700' : 'bg-yellow-50 text-yellow-700'}`}>
                  Target: {item.target}{item.unit}
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-600">Progress</span>
                    <span className="font-medium text-gray-900">{Math.min(percentage, 100).toFixed(0)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${isOnTarget ? 'bg-green-500' : 'bg-blue-500'}`}
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  {item.trend === 'up' ? (
                    <TrendingUp size={14} className="text-green-500" />
                  ) : (
                    <TrendingDown size={14} className="text-green-500" />
                  )}
                  <span className="text-xs text-green-600 font-medium">{item.trendValue}%</span>
                  <span className="text-xs text-gray-400">since last month</span>
                </div>
              </div>

              <SimpleLineChart data={item.chartData} color={isOnTarget ? '#10b981' : '#3b82f6'} height={40} />
            </div>
          );
        })}
      </div>

      {/* Detailed Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Code Issues Summary */}
        <div className="bg-white p-4 md:p-6 rounded-xl border border-gray-100 shadow-sm cursor-pointer hover:shadow-md transition-shadow">
          <h3 className="font-bold text-gray-800 mb-6">Issue Distribution</h3>
          <div className="space-y-4">
            {[
              { type: 'Security Vulnerabilities', count: 2, color: 'bg-red-500' },
              { type: 'Performance Issues', count: 5, color: 'bg-orange-500' },
              { type: 'Code Smells', count: 12, color: 'bg-yellow-500' },
              { type: 'Technical Debt', count: 8, color: 'bg-blue-500' },
            ].map((item) => (
              <div key={item.type} className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className={`w-3 h-3 rounded-full ${item.color} flex-shrink-0`}></div>
                  <span className="text-sm text-gray-600 truncate">{item.type}</span>
                </div>
                <span className={`text-sm font-medium flex-shrink-0 ml-2 ${item.color.replace('bg-', 'text-')}`}>{item.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* File Quality Breakdown */}
        <div className="bg-white p-4 md:p-6 rounded-xl border border-gray-100 shadow-sm cursor-pointer hover:shadow-md transition-shadow">
          <h3 className="font-bold text-gray-800 mb-6">File Health Status</h3>
          <div className="space-y-4">
            {[
              { status: 'Excellent', files: 142, color: 'bg-green-500' },
              { status: 'Good', files: 89, color: 'bg-blue-500' },
              { status: 'Fair', files: 34, color: 'bg-yellow-500' },
              { status: 'Needs Work', files: 12, color: 'bg-red-500' },
            ].map((item) => {
              const total = 142 + 89 + 34 + 12;
              const percentage = (item.files / total) * 100;

              return (
                <div key={item.status} className="flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-1">
                    <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                    <span className="text-sm text-gray-600">{item.status}</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900 ml-2">{item.files}</span>
                  <div className="w-20 bg-gray-200 rounded-full h-2 hidden sm:block">
                    <div className={`h-2 rounded-full ${item.color}`} style={{ width: `${percentage}%` }}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

const SprintCycleView = () => {
  const getStatusColor = (status) => {
    switch(status) {
      case 'completed': return 'bg-green-50 text-green-700 border-green-200';
      case 'in-progress': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'pending': return 'bg-gray-50 text-gray-700 border-gray-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'completed': return '✓';
      case 'in-progress': return '→';
      case 'pending': return '○';
      default: return '○';
    }
  };

  const completionPercentage = (MOCK_SPRINT_CYCLE.completedPoints / MOCK_SPRINT_CYCLE.totalStoryPoints) * 100;

  return (
    <div className="p-4 md:p-8 animate-fade-in space-y-8">
      {/* Sprint Header */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-xl border border-indigo-100">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="text-sm text-gray-600 mb-1">Current Sprint</p>
            <h2 className="text-3xl font-bold text-indigo-700">Sprint {MOCK_SPRINT_CYCLE.sprintNumber}</h2>
            <p className="text-sm text-gray-500 mt-2">{MOCK_SPRINT_CYCLE.startDate} to {MOCK_SPRINT_CYCLE.endDate}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-2">Sprint Goal</p>
            <p className="text-base font-medium text-gray-900">{MOCK_SPRINT_CYCLE.sprintGoal}</p>
          </div>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Sprint Progress</span>
                <span className="font-bold text-indigo-700">{completionPercentage.toFixed(0)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div className="h-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" style={{ width: `${completionPercentage}%` }}></div>
              </div>
            </div>
            <div className="flex gap-4 text-sm">
              <div>
                <span className="text-gray-500">Points:</span> <span className="font-bold text-gray-900">{MOCK_SPRINT_CYCLE.completedPoints}/{MOCK_SPRINT_CYCLE.totalStoryPoints}</span>
              </div>
              <div>
                <span className="text-gray-500">Velocity:</span> <span className="font-bold text-green-600">{MOCK_SPRINT_CYCLE.velocity}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Week 1 & Week 2 Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Week 1 */}
        <div className="bg-white p-4 md:p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            Week 1: Development & Demo
          </h3>
          <div className="space-y-3">
            {MOCK_SPRINT_CYCLE.week1.map((activity, idx) => (
              <div key={idx} className={`p-4 rounded-lg border-2 cursor-pointer hover:shadow-md transition-all ${getStatusColor(activity.status)}`}>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-semibold text-sm">{activity.day}</p>
                    <h4 className="font-bold text-base mt-1">{activity.event}</h4>
                  </div>
                  <div className="text-2xl font-bold">{getStatusIcon(activity.status)}</div>
                </div>
                <p className="text-xs opacity-75 mb-2">{activity.description}</p>
                <div className="flex items-center gap-2 mt-3">
                  <span className="text-xs px-2 py-1 bg-white bg-opacity-50 rounded">👥 {activity.attendees} members</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Week 2 */}
        <div className="bg-white p-4 md:p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2">
            <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
            Week 2: Refinement & Release
          </h3>
          <div className="space-y-3">
            {MOCK_SPRINT_CYCLE.week2.map((activity, idx) => (
              <div key={idx} className={`p-4 rounded-lg border-2 cursor-pointer hover:shadow-md transition-all ${getStatusColor(activity.status)}`}>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-semibold text-sm">{activity.day}</p>
                    <h4 className="font-bold text-base mt-1">{activity.event}</h4>
                  </div>
                  <div className="text-2xl font-bold">{getStatusIcon(activity.status)}</div>
                </div>
                <p className="text-xs opacity-75 mb-2">{activity.description}</p>
                <div className="flex items-center gap-2 mt-3">
                  <span className="text-xs px-2 py-1 bg-white bg-opacity-50 rounded">👥 {activity.attendees} members</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sprint Outputs */}
      <div className="bg-white p-4 md:p-6 rounded-xl border border-gray-100 shadow-sm">
        <h3 className="font-bold text-gray-800 mb-6">Sprint Deliverables</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MOCK_SPRINT_CYCLE.outputs.map((output, idx) => {
            const statusColor = output.status === 'completed' ? 'bg-green-50 border-green-200 text-green-700' 
                              : output.status === 'in-progress' ? 'bg-blue-50 border-blue-200 text-blue-700'
                              : 'bg-gray-50 border-gray-200 text-gray-700';
            
            return (
              <div key={idx} className={`p-4 rounded-lg border-2 cursor-pointer hover:shadow-md ${statusColor} transition-all`}>
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-sm flex-1">{output.title}</h4>
                  <span className="text-xs font-bold px-2 py-1 bg-white bg-opacity-50 rounded ml-2">{output.points} pts</span>
                </div>
                <div className="flex items-center justify-between mt-3 text-xs">
                  <span className="opacity-75">👤 {output.contributor}</span>
                  <span className="font-bold uppercase tracking-wider">{output.status.replace('-', ' ')}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Agile Metrics Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 md:p-6 rounded-xl border border-gray-100 shadow-sm cursor-pointer hover:shadow-md">
          <p className="text-xs text-gray-500 mb-1">Completed Tasks</p>
          <p className="text-2xl font-bold text-green-600">{MOCK_SPRINT_CYCLE.week1.filter(w => w.status === 'completed').length + MOCK_SPRINT_CYCLE.week2.filter(w => w.status === 'completed').length}/10</p>
          <p className="text-xs text-gray-400 mt-2">Days: Mon-Wed</p>
        </div>
        <div className="bg-white p-4 md:p-6 rounded-xl border border-gray-100 shadow-sm cursor-pointer hover:shadow-md">
          <p className="text-xs text-gray-500 mb-1">In Progress</p>
          <p className="text-2xl font-bold text-blue-600">{MOCK_SPRINT_CYCLE.week2.filter(w => w.status === 'in-progress').length}</p>
          <p className="text-xs text-gray-400 mt-2">Days: Thu-Fri</p>
        </div>
        <div className="bg-white p-4 md:p-6 rounded-xl border border-gray-100 shadow-sm cursor-pointer hover:shadow-md">
          <p className="text-xs text-gray-500 mb-1">Story Points</p>
          <p className="text-2xl font-bold text-indigo-600">{MOCK_SPRINT_CYCLE.completedPoints}/{MOCK_SPRINT_CYCLE.totalStoryPoints}</p>
          <p className="text-xs text-gray-400 mt-2">{completionPercentage.toFixed(0)}% Complete</p>
        </div>
        <div className="bg-white p-4 md:p-6 rounded-xl border border-gray-100 shadow-sm cursor-pointer hover:shadow-md">
          <p className="text-xs text-gray-500 mb-1">Sprint Health</p>
          <p className="text-2xl font-bold text-purple-600">On Track</p>
          <p className="text-xs text-gray-400 mt-2">Velocity: {MOCK_SPRINT_CYCLE.velocity}%</p>
        </div>
      </div>

      {/* Sprint Notes & Insights */}
      <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-200">
        <h3 className="font-bold text-gray-800 mb-4">Sprint Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          <div>
            <p className="font-semibold text-gray-700 mb-2">✓ What's Working</p>
            <ul className="text-gray-600 space-y-1 text-xs">
              <li>• Daily standups improve communication</li>
              <li>• Code reviews catching bugs early</li>
              <li>• Team velocity trending up</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-gray-700 mb-2">⚠ Challenges</p>
            <ul className="text-gray-600 space-y-1 text-xs">
              <li>• External API delays in Week 1</li>
              <li>• Database migration complexity</li>
              <li>• Test automation gaps</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-gray-700 mb-2">→ Next Actions</p>
            <ul className="text-gray-600 space-y-1 text-xs">
              <li>• Deploy to production Friday</li>
              <li>• Plan Sprint 26 on Monday</li>
              <li>• Retrospective debrief</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main App Component ---

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      if (typeof window !== 'undefined') {
        if (window.innerWidth < 1024) setSidebarOpen(false);
        else setSidebarOpen(true);
      }
    };
    
    // Initial check
    handleResize();
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="flex h-screen bg-gray-50 font-sans text-gray-900 overflow-hidden">
      {/* Sidebar Overlay for Mobile */}
      {!sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-20" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside 
        className={`fixed lg:static inset-y-0 left-0 z-30 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:w-0 lg:border-none lg:overflow-hidden'
        } lg:translate-x-0 lg:w-64`}
      >
        <div className="h-full flex flex-col">
          <div className="flex items-center gap-3 px-6 py-6 border-b border-gray-100">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Activity className="text-white" size={20} />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
              DevPulse
            </span>
          </div>

          <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
            <SidebarItem 
              icon={LayoutDashboard} 
              label="Overview" 
              active={activeTab === 'dashboard'} 
              onClick={() => { setActiveTab('dashboard'); if (window.innerWidth < 1024) setSidebarOpen(false); }} 
            />
            <SidebarItem 
              icon={Users} 
              label="Team" 
              active={activeTab === 'team'} 
              onClick={() => { setActiveTab('team'); if (window.innerWidth < 1024) setSidebarOpen(false); }} 
            />
            <SidebarItem 
              icon={Briefcase} 
              label="Projects" 
              active={activeTab === 'projects'} 
              onClick={() => { setActiveTab('projects'); if (window.innerWidth < 1024) setSidebarOpen(false); }} 
            />
            <div className="pt-6 pb-2 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Agile & Insights
            </div>
            <SidebarItem 
              icon={Calendar} 
              label="Sprint Cycle" 
              active={activeTab === 'sprint'} 
              onClick={() => { setActiveTab('sprint'); if (window.innerWidth < 1024) setSidebarOpen(false); }} 
            />
            <SidebarItem 
              icon={Activity} 
              label="DORA Metrics" 
              active={activeTab === 'dora'} 
              onClick={() => { setActiveTab('dora'); if (window.innerWidth < 1024) setSidebarOpen(false); }} 
            />
            <SidebarItem 
              icon={CheckCircle2} 
              label="Code Quality" 
              active={activeTab === 'quality'} 
              onClick={() => { setActiveTab('quality'); if (window.innerWidth < 1024) setSidebarOpen(false); }} 
            />
          </nav>

          <div className="p-4 border-t border-gray-100">
            <SidebarItem icon={Settings} label="Settings" active={false} onClick={() => {}} />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative w-full">
        {/* Mobile Sidebar Toggle */}
        <button 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="lg:hidden absolute top-4 left-4 z-40 p-2 bg-white rounded-md shadow-md text-gray-600"
        >
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <Header title={
          activeTab === 'dashboard' ? 'Dashboard' : 
          activeTab === 'team' ? 'Team Members' : 
          activeTab === 'projects' ? 'Active Projects' :
          activeTab === 'sprint' ? 'Sprint Cycle' :
          activeTab === 'dora' ? 'DORA Metrics' : 'Code Quality'
        } />

        <div className="flex-1 overflow-y-auto scrollbar-hide">
          {activeTab === 'dashboard' && <DashboardView />}
          {activeTab === 'team' && <TeamView />}
          {activeTab === 'projects' && <ProjectsView />}
          {activeTab === 'sprint' && <SprintCycleView />}
          {activeTab === 'dora' && <DORAMetricsView />}
          {activeTab === 'quality' && <CodeQualityView />}
        </div>
      </main>
    </div>
  );
}