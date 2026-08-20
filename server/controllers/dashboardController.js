const User = require('../models/User');

// @desc    Get dashboard statistics
// @route   GET /api/dashboard/stats
// @access  Private
const getDashboardStats = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Mock data structures to represent the premium dashboard until other modules are built
    // The statistics match the requested design aesthetics.
    const stats = {
      kpis: {
        resumeScore: { value: 82, label: 'Excellent', trend: [65, 70, 75, 72, 80, 78, 82] },
        jobMatch: { value: 76, label: 'Good Match', trend: [50, 55, 60, 68, 70, 75, 76] },
        interviews: { value: 12, label: 'This Month', trend: [2, 4, 3, 5, 8, 10, 12] },
        applications: { value: 24, label: 'Total Applied', trend: [5, 8, 12, 15, 18, 20, 24] },
        skillsToImprove: { value: 5, label: 'Focus Areas', trend: [10, 9, 8, 7, 6, 6, 5] },
      },
      applicationOverview: [
        { name: 'Applied', value: 12, color: '#6366f1' },
        { name: 'Interview', value: 6, color: '#3b82f6' },
        { name: 'Offered', value: 2, color: '#10b981' },
        { name: 'Rejected', value: 4, color: '#ef4444' }
      ],
      recentActivity: [
        { id: 1, type: 'analyze', title: 'Resume analyzed', desc: 'Your resume scored 82%', time: '2h ago', iconBg: 'bg-indigo-500/20', iconColor: 'text-indigo-500' },
        { id: 2, type: 'apply', title: 'Applied to Google - Software Engineer', desc: 'Application submitted successfully', time: '5h ago', iconBg: 'bg-green-500/20', iconColor: 'text-green-500' },
        { id: 3, type: 'interview', title: 'Interview scheduled with Microsoft', desc: 'Interview on 25 May 2024', time: '1d ago', iconBg: 'bg-blue-500/20', iconColor: 'text-blue-500' },
        { id: 4, type: 'practice', title: 'AI Interview Practice completed', desc: 'You scored 85% in the interview', time: '2d ago', iconBg: 'bg-purple-500/20', iconColor: 'text-purple-500' }
      ],
      upcomingInterviews: [
        { id: 1, company: 'Microsoft', role: 'Full Stack Developer', date: '25 May, 2024 • 10:00 AM', logo: 'M' },
        { id: 2, company: 'Google', role: 'Software Engineer', date: '28 May, 2024 • 11:30 AM', logo: 'G' },
        { id: 3, company: 'Amazon', role: 'SDE Intern', date: '02 Jun, 2024 • 02:00 PM', logo: 'A' }
      ],
      skillsBreakdown: [
        { name: 'JavaScript', progress: 90, color: 'bg-yellow-400' },
        { name: 'React.js', progress: 85, color: 'bg-blue-400' },
        { name: 'Node.js', progress: 75, color: 'bg-green-500' },
        { name: 'MongoDB', progress: 70, color: 'bg-green-600' },
        { name: 'AWS', progress: 60, color: 'bg-orange-500' },
        { name: 'TypeScript', progress: 55, color: 'bg-blue-600' }
      ],
      skillsToImproveList: [
        { name: 'System Design', priority: 'High Priority', color: 'text-red-500' },
        { name: 'Docker', priority: 'High Priority', color: 'text-red-500' },
        { name: 'Kubernetes', priority: 'Medium Priority', color: 'text-orange-500' },
        { name: 'GraphQL', priority: 'Low Priority', color: 'text-green-500' },
        { name: 'CI/CD', priority: 'Low Priority', color: 'text-green-500' }
      ]
    };

    res.json({
      user: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        profileImage: user.profileImage
      },
      stats
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardStats
};
