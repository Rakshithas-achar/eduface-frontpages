import React, { useState, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';
import Button from '../../components/Button/Button';
import axiosClient from '../../utils/axiosClient';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('week');
  const [classAnalytics, setClassAnalytics] = useState([]);
  const [topPerformers, setTopPerformers] = useState([]);
  const [lowAttendance, setLowAttendance] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchAnalytics();
  }, [timeRange]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const response = await axiosClient.get('/analytics/faculty', {
        params: { range: timeRange },
      });
      setClassAnalytics(response.data.classAnalytics || []);
      setTopPerformers(response.data.topPerformers || []);
      setLowAttendance(response.data.lowAttendance || []);
    } catch (err) {
      console.error('Failed to fetch analytics:', err);
      // Use mock data if API fails
      setClassAnalytics([
        { class: 'CSE-5-A', total: 45, avgAttendance: '94%', trend: 'up', trendValue: '+2%' },
        { class: 'ISE-5-B', total: 43, avgAttendance: '91%', trend: 'down', trendValue: '-1%' },
        { class: 'ECE-5-A', total: 48, avgAttendance: '96%', trend: 'up', trendValue: '+3%' },
      ]);
      setTopPerformers([
        { name: 'Rakshitha S', class: 'CSE-5-A', attendance: '100%', present: 90, total: 90 },
        { name: 'Rohan Kumar', class: 'ISE-5-B', attendance: '98%', present: 88, total: 90 },
        { name: 'Priya Sharma', class: 'ECE-5-A', attendance: '97%', present: 87, total: 90 },
      ]);
      setLowAttendance([
        { name: 'Student A', class: 'CSE-5-A', attendance: '65%', present: 59, total: 90 },
        { name: 'Student B', class: 'ISE-5-B', attendance: '68%', present: 61, total: 90 },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleTimeRangeChange = (range) => {
    setTimeRange(range);
  };

  const handleDownloadDistribution = async () => {
    try {
      const response = await axiosClient.get('/analytics/distribution/download', {
        params: { range: timeRange },
        responseType: 'blob',
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `attendance_distribution_${timeRange}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      alert('Download will work when backend is connected');
      console.error(err);
    }
  };

  // Line Chart Data - Attendance Trends
  const getLineChartData = () => {
    const labels = timeRange === 'week' 
      ? ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
      : timeRange === 'month'
      ? ['Week 1', 'Week 2', 'Week 3', 'Week 4']
      : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'];

    const data = timeRange === 'week'
      ? [92, 94, 89, 96, 93, 91]
      : timeRange === 'month'
      ? [91, 93, 89, 94]
      : [88, 90, 92, 91, 93, 94, 92, 95];

    return {
      labels,
      datasets: [
        {
          label: 'Attendance %',
          data,
          borderColor: 'rgb(59, 130, 246)',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          tension: 0.4,
          fill: true,
          pointRadius: 5,
          pointHoverRadius: 7,
          pointBackgroundColor: 'rgb(59, 130, 246)',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
        },
      ],
    };
  };

  // Doughnut Chart Data - Student Distribution
  const getDoughnutChartData = () => {
    return {
      labels: ['90-100%', '80-89%', '70-79%', 'Below 70%'],
      datasets: [
        {
          label: 'Students',
          data: [45, 35, 15, 5],
          backgroundColor: [
            'rgba(34, 197, 94, 0.8)',
            'rgba(59, 130, 246, 0.8)',
            'rgba(251, 191, 36, 0.8)',
            'rgba(239, 68, 68, 0.8)',
          ],
          borderColor: [
            'rgba(34, 197, 94, 1)',
            'rgba(59, 130, 246, 1)',
            'rgba(251, 191, 36, 1)',
            'rgba(239, 68, 68, 1)',
          ],
          borderWidth: 2,
        },
      ],
    };
  };

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return context.dataset.label + ': ' + context.parsed.y + '%';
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

  const doughnutChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const label = context.label || '';
            const value = context.parsed || 0;
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            return label + ': ' + value + ' students (' + percentage + '%)';
          }
        }
      }
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Attendance Analytics</h1>
        <p className="text-gray-600 mt-2">Detailed insights and performance metrics</p>
      </div>

      {/* Time Range Selector */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Select Time Range</h2>
          <div className="flex space-x-2">
            <button
              onClick={() => handleTimeRangeChange('week')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                timeRange === 'week' 
                  ? 'bg-primary-600 text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              This Week
            </button>
            <button
              onClick={() => handleTimeRangeChange('month')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                timeRange === 'month' 
                  ? 'bg-primary-600 text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              This Month
            </button>
            <button
              onClick={() => handleTimeRangeChange('semester')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                timeRange === 'semester' 
                  ? 'bg-primary-600 text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              This Semester
            </button>
            <button
              onClick={() => handleTimeRangeChange('custom')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                timeRange === 'custom' 
                  ? 'bg-primary-600 text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Custom Range
            </button>
          </div>
        </div>
      </div>

      {/* Attendance Trends Line Chart */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Attendance Trends</h2>
        <div className="h-80">
          <Line data={getLineChartData()} options={lineChartOptions} />
        </div>
      </div>

      {/* Class-wise Analytics */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Class-wise Performance</h2>
        {loading ? (
          <p className="text-center text-gray-500 py-8">Loading analytics...</p>
        ) : classAnalytics.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Class</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total Students</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Avg Attendance</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Trend</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {classAnalytics.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-semibold text-gray-900">{item.class}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-700">{item.total}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`font-semibold ${
                        parseInt(item.avgAttendance) >= 95 ? 'text-green-600' :
                        parseInt(item.avgAttendance) >= 90 ? 'text-blue-600' :
                        'text-yellow-600'
                      }`}>
                        {item.avgAttendance}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                        item.trend === 'up' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {item.trend === 'up' ? '↑' : '↓'} {item.trendValue}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-center text-gray-500 py-8">No analytics data available</p>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Top Performers */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Top Performers</h2>
            <span className="text-sm text-gray-500">Last 90 days</span>
          </div>
          {topPerformers.length > 0 ? (
            <div className="space-y-4">
              {topPerformers.map((student, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-green-200 rounded-full flex items-center justify-center">
                      <span className="text-green-800 font-bold">#{index + 1}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{student.name}</p>
                      <p className="text-sm text-gray-600">{student.class} • {student.present}/{student.total} days</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-green-600">{student.attendance}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-8">No data available</p>
          )}
        </div>

        {/* Low Attendance Students */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Needs Attention</h2>
            <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-xs font-semibold">
              {lowAttendance.length} Students
            </span>
          </div>
          {lowAttendance.length > 0 ? (
            <div className="space-y-4">
              {lowAttendance.map((student, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-red-50 rounded-lg border-l-4 border-red-500">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-red-200 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{student.name}</p>
                      <p className="text-sm text-gray-600">{student.class} • {student.present}/{student.total} days</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-red-600">{student.attendance}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-8">No students need attention</p>
          )}
        </div>
      </div>

      {/* Student-wise Performance Doughnut Chart */}
      <div className="bg-white rounded-lg shadow-md p-6 mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Student-wise Attendance Distribution</h2>
          <Button onClick={handleDownloadDistribution} variant="primary" size="sm">
            <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download
          </Button>
        </div>
        <div className="h-80 flex items-center justify-center">
          <div className="w-full max-w-md">
            <Doughnut data={getDoughnutChartData()} options={doughnutChartOptions} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
