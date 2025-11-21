import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import DashboardCard from '../../components/DashboardCard/DashboardCard';
import axiosClient from '../../utils/axiosClient';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const FacultyDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    todayAttendance: '0%',
    absentStudents: 0,
    lateArrivals: 0,
    weeklyAverage: '0%',
  });
  const [recentAbsences, setRecentAbsences] = useState([]);
  const [classPerformance, setClassPerformance] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, absencesRes, performanceRes] = await Promise.all([
        axiosClient.get('/dashboard/faculty/stats'),
        axiosClient.get('/dashboard/faculty/recent-absences'),
        axiosClient.get('/dashboard/faculty/class-performance'),
      ]);
      setStats(statsRes.data);
      setRecentAbsences(absencesRes.data);
      setClassPerformance(performanceRes.data);
    } catch (err) {
      console.error('Failed to fetch dashboard data:', err);
      // Mock data
      setStats({
        todayAttendance: '94%',
        presentCount: 205,
        totalCount: 218,
        absentStudents: 13,
        lateArrivals: 7,
        weeklyAverage: '92%',
        trend: 'Up 2% from last week'
      });
      setClassPerformance([
        { className: 'CSE-5-A', attendance: '95%' },
        { className: 'ISE-5-B', attendance: '92%' },
        { className: 'ECE-5-A', attendance: '96%' },
      ]);
      setRecentAbsences([
        { student: 'John Doe', class: 'CSE-5-A', reason: 'Sick Leave', date: 'Today' },
        { student: 'Jane Smith', class: 'ISE-5-B', reason: 'Family Emergency', date: 'Today' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const statsData = [
    {
      title: 'Today\'s Attendance',
      value: stats.todayAttendance,
      subtitle: `${stats.presentCount || 0}/${stats.totalCount || 0} students`,
      color: 'green',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: 'Absent Students',
      value: stats.absentStudents,
      subtitle: 'Require attention',
      color: 'red',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      ),
    },
    {
      title: 'Late Arrivals',
      value: stats.lateArrivals,
      subtitle: 'This morning',
      color: 'yellow',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: 'Weekly Average',
      value: stats.weeklyAverage,
      subtitle: stats.trend || 'No change from last week',
      color: 'blue',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
    },
  ];

  // Chart data for 7-day trend
  const chartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Attendance %',
        data: [92, 94, 89, 96, 93, 91, 94],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
        fill: true,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: 'rgb(59, 130, 246)',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return 'Attendance: ' + context.parsed.y + '%';
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          callback: function(value) {
            return value + '%';
          }
        }
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-500">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Faculty Dashboard</h1>
        <p className="text-gray-600 mt-2">Monitor student attendance and academic performance</p>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statsData.map((stat, index) => (
          <DashboardCard
            key={index}
            title={stat.title}
            value={stat.value}
            subtitle={stat.subtitle}
            icon={stat.icon}
            color={stat.color}
          />
        ))}
      </div>

      {/* Class Performance */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Class-wise Performance (Today)</h2>
        {classPerformance.length > 0 ? (
          <div className="space-y-4">
            {classPerformance.map((item, index) => (
              <div key={index} className="flex items-center">
                <div className="w-24 font-medium text-gray-700">{item.className}</div>
                <div className="flex-1 mx-4">
                  <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${
                        parseInt(item.attendance) >= 90 ? 'bg-green-500' : 'bg-yellow-500'
                      } rounded-full transition-all duration-500`}
                      style={{ width: item.attendance }}
                    ></div>
                  </div>
                </div>
                <div className={`w-16 text-right font-semibold ${
                  parseInt(item.attendance) >= 90 ? 'text-green-600' : 'text-yellow-600'
                }`}>
                  {item.attendance}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-4">No class performance data available</p>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-8">
        {/* Recent Absences */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Absences</h2>
          {recentAbsences.length > 0 ? (
            <div className="space-y-3">
              {recentAbsences.map((absence, index) => (
                <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                      <span className="text-gray-600 font-medium">{absence.student?.charAt(0) || 'U'}</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{absence.student}</p>
                      <p className="text-sm text-gray-500">{absence.class} • {absence.reason || 'No reason'}</p>
                    </div>
                  </div>
                  <span className="text-xs text-gray-500">{absence.date}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-4">No recent absences</p>
          )}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <button 
              onClick={() => navigate('/faculty/attendance')}
              className="w-full flex items-center space-x-4 p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
            >
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-900">View Attendance</p>
                <p className="text-sm text-gray-600">Check today's records</p>
              </div>
            </button>

            <button 
              onClick={() => navigate('/faculty/analytics')}
              className="w-full flex items-center space-x-4 p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
            >
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-900">View Analytics</p>
                <p className="text-sm text-gray-600">Detailed insights</p>
              </div>
            </button>

            <button 
              onClick={() => navigate('/faculty/reports')}
              className="w-full flex items-center space-x-4 p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
            >
              <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-900">Generate Report</p>
                <p className="text-sm text-gray-600">Export attendance data</p>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Attendance Trends Chart */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Attendance Trends (Last 7 Days)</h2>
        <div className="h-64">
          <Line data={chartData} options={chartOptions} />
        </div>
      </div>
    </div>
  );
};

export default FacultyDashboard;
