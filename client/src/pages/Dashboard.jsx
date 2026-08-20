import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import Layout from '../components/Layout';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';
import { Loader2, FileText, Target, Calendar as CalendarIcon, Briefcase, Star, ChevronRight, MoreHorizontal } from 'lucide-react';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const res = await api.get('/dashboard/stats');
        setData(res.data.stats);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <Layout>
        <div className="flex-1 flex flex-col items-center justify-center h-full min-h-[60vh]">
          <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
          <p className="text-gray-500">Loading your career dashboard...</p>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="flex-1 flex flex-col items-center justify-center h-full min-h-[60vh]">
          <div className="bg-red-50 text-red-500 p-6 rounded-2xl max-w-md text-center border border-red-100">
            <h3 className="text-lg font-semibold mb-2">Oops! Something went wrong</h3>
            <p>{error}</p>
            <button 
              onClick={() => window.location.reload()}
              className="mt-4 px-4 py-2 bg-red-100 hover:bg-red-200 rounded-lg text-red-600 transition-colors font-medium text-sm"
            >
              Try Again
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  if (!data) return null;

  const { 
    kpis, 
    applicationOverview, 
    recentActivity, 
    upcomingInterviews, 
    skillsBreakdown, 
    skillsToImproveList 
  } = data;

  // Icons mapping for KPIs
  const kpiIcons = {
    resumeScore: { icon: FileText, color: 'text-indigo-500', bg: 'bg-indigo-50' },
    jobMatch: { icon: Target, color: 'text-green-500', bg: 'bg-green-50' },
    interviews: { icon: CalendarIcon, color: 'text-blue-500', bg: 'bg-blue-50' },
    applications: { icon: Briefcase, color: 'text-orange-500', bg: 'bg-orange-50' },
    skillsToImprove: { icon: Star, color: 'text-purple-500', bg: 'bg-purple-50' },
  };

  // Sparkline generator (simple SVG polyline)
  const renderSparkline = (trend, colorClass) => {
    const min = Math.min(...trend);
    const max = Math.max(...trend);
    const range = max - min || 1;
    const points = trend.map((val, i) => {
      const x = (i / (trend.length - 1)) * 100;
      const y = 100 - ((val - min) / range) * 80; // keep some padding
      return `${x},${y}`;
    }).join(' ');

    return (
      <svg className="w-full h-12 mt-4" viewBox="0 0 100 100" preserveAspectRatio="none">
        <polyline
          points={points}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={colorClass}
        />
      </svg>
    );
  };

  return (
    <Layout>
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        
        {/* Left Column (Main Content) - Takes up 3 columns on xl screens */}
        <div className="xl:col-span-3 space-y-6">
          
          {/* KPI Cards Row */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {Object.entries(kpis).map(([key, stat]) => {
              const config = kpiIcons[key];
              const Icon = config.icon;
              return (
                <div key={key} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-2.5 rounded-xl ${config.bg}`}>
                      <Icon className={`w-5 h-5 ${config.color}`} />
                    </div>
                    <span className="text-sm font-medium text-gray-700 capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-gray-900">
                      {stat.value}{key === 'resumeScore' || key === 'jobMatch' ? '%' : ''}
                    </h3>
                    <p className={`text-xs mt-1 font-medium ${config.color}`}>
                      {stat.label}
                    </p>
                  </div>
                  {renderSparkline(stat.trend, config.color)}
                </div>
              );
            })}
          </div>

          {/* Middle Row: Charts & Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Application Overview Donut Chart */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm relative">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Application Overview</h3>
                <button className="text-gray-400 hover:text-gray-600"><MoreHorizontal className="w-5 h-5" /></button>
              </div>
              <div className="flex items-center justify-between">
                <div className="w-48 h-48 relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={applicationOverview}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                      >
                        {applicationOverview.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <RechartsTooltip 
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-3xl font-bold text-gray-900">24</span>
                    <span className="text-xs text-gray-500 font-medium">Total</span>
                  </div>
                </div>
                <div className="flex-1 ml-8 space-y-4">
                  {applicationOverview.map((item) => (
                    <div key={item.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></span>
                        <span className="text-sm font-medium text-gray-700">{item.name}</span>
                      </div>
                      <span className="text-sm text-gray-500">
                        {item.value} ({Math.round((item.value / 24) * 100)}%)
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
                <button className="text-xs font-medium text-gray-500 hover:text-gray-700 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200">View All</button>
              </div>
              <div className="space-y-6">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex gap-4">
                    <div className={`p-2.5 rounded-xl h-fit ${activity.iconBg}`}>
                      {activity.type === 'analyze' && <FileText className={`w-5 h-5 ${activity.iconColor}`} />}
                      {activity.type === 'apply' && <Briefcase className={`w-5 h-5 ${activity.iconColor}`} />}
                      {activity.type === 'interview' && <CalendarIcon className={`w-5 h-5 ${activity.iconColor}`} />}
                      {activity.type === 'practice' && <Star className={`w-5 h-5 ${activity.iconColor}`} />}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-gray-900">{activity.title}</h4>
                      <p className="text-xs text-gray-500 mt-1">{activity.desc}</p>
                    </div>
                    <span className="text-xs text-gray-400 whitespace-nowrap">{activity.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Row: Skills */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Skills Breakdown */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Skills Breakdown</h3>
                <button className="text-xs font-medium text-primary hover:text-primary-light">View Full Report</button>
              </div>
              <div className="space-y-5">
                {skillsBreakdown.map((skill) => (
                  <div key={skill.name} className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-xs font-bold text-gray-700 border border-gray-100">
                      {skill.name.substring(0, 2).toUpperCase()}
                    </div>
                    <span className="w-24 text-sm font-medium text-gray-700">{skill.name}</span>
                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full bg-gradient-to-r from-primary to-primary-light`} 
                        style={{ width: `${skill.progress}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-gray-500 w-8 text-right">{skill.progress}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills to Improve */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Skills to Improve</h3>
                <button className="text-xs font-medium text-primary flex items-center hover:text-primary-light">
                  View Roadmap <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-4">
                {skillsToImproveList.map((skill, index) => (
                  <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer group">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg bg-white shadow-sm border border-gray-100 group-hover:border-gray-200 transition-colors`}>
                        <Target className={`w-4 h-4 ${skill.color}`} />
                      </div>
                      <span className="text-sm font-medium text-gray-800">{skill.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-xs font-medium ${skill.color}`}>{skill.priority}</span>
                      <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-gray-500" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
        </div>

        {/* Right Column (Sidebar/Widgets) - Takes up 1 column on xl screens */}
        <div className="space-y-6">
          
          {/* Profile Card */}
          <div className="bg-[#0f1423] rounded-3xl p-6 relative overflow-hidden text-center border border-white/5 shadow-xl">
            {/* Background waves */}
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-primary/20 to-transparent"></div>
            <svg className="absolute top-10 left-0 w-full opacity-20" viewBox="0 0 1440 320" preserveAspectRatio="none">
              <path fill="#ffffff" fillOpacity="1" d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
            </svg>
            
            <div className="relative z-10 pt-4">
              <div className="w-20 h-20 mx-auto rounded-full bg-white p-1 shadow-lg mb-4">
                <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center">
                  {user?.profileImage ? (
                    <img src={user.profileImage} alt={user.fullName} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-2xl font-bold text-primary">{user?.fullName?.charAt(0) || 'U'}</span>
                  )}
                </div>
              </div>
              <h2 className="text-xl font-bold text-white mb-1">{user?.fullName || 'John Doe'}</h2>
              <p className="text-sm text-gray-400 mb-3">Full Stack Developer</p>
              <div className="inline-block px-3 py-1 bg-white/10 rounded-full border border-white/5 text-xs text-gray-300 font-medium mb-6">
                {user?.role?.replace('_', ' ') || 'Job Seeker'}
              </div>
              
              <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-sm font-medium transition-colors group">
                View Profile
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
              </button>
            </div>
          </div>

          {/* Upcoming Interviews Widget */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Upcoming Interviews</h3>
              <button className="text-xs font-medium text-gray-500 hover:text-gray-700 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200">View All</button>
            </div>
            <div className="space-y-4">
              {upcomingInterviews.map((interview) => (
                <div key={interview.id} className="flex gap-4 p-3 hover:bg-gray-50 rounded-xl transition-colors border border-transparent hover:border-gray-100 cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-white shadow-sm border border-gray-100 flex items-center justify-center text-xl font-bold text-gray-700">
                    {/* Placeholder for company logos */}
                    {interview.logo === 'M' && <span className="text-blue-500">M</span>}
                    {interview.logo === 'G' && <span className="text-red-500">G</span>}
                    {interview.logo === 'A' && <span className="text-orange-500">a</span>}
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <h4 className="text-sm font-semibold text-gray-900 truncate">{interview.company}</h4>
                    <p className="text-xs text-gray-500 mt-0.5 truncate">{interview.role}</p>
                    <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                      <CalendarIcon className="w-3 h-3" /> {interview.date}
                    </p>
                  </div>
                  <button className="w-8 h-8 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-colors">
                    <CalendarIcon className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
