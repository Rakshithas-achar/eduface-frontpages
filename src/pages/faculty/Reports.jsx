import React, { useState } from 'react';
import Button from '../../components/Button/Button';

const Reports = () => {
  const [reportType, setReportType] = useState('daily');
  const [selectedClass, setSelectedClass] = useState('all');
  const [dateRange, setDateRange] = useState({
    start: new Date().toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0],
  });

  const recentReports = [
    { id: 1, name: 'Daily Attendance - 10-A', date: '2024-01-15', type: 'Daily', format: 'PDF', size: '245 KB' },
    { id: 2, name: 'Monthly Report - All Classes', date: '2024-01-01', type: 'Monthly', format: 'Excel', size: '1.2 MB' },
    { id: 3, name: 'Student Performance - John Doe', date: '2024-01-14', type: 'Individual', format: 'PDF', size: '180 KB' },
    { id: 4, name: 'Weekly Summary - 11-A', date: '2024-01-08', type: 'Weekly', format: 'PDF', size: '320 KB' },
  ];

  const handleGenerateReport = () => {
    alert(`Generating ${reportType} report for ${selectedClass === 'all' ? 'all classes' : selectedClass}...`);
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Generate Reports</h1>
        <p className="text-gray-600 mt-2">Create and download attendance reports</p>
      </div>

      {/* Report Generator */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Report Configuration</h2>
        
        <div className="space-y-6">
          {/* Report Type Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Report Type</label>
            <div className="grid md:grid-cols-4 gap-4">
              {['daily', 'weekly', 'monthly', 'custom'].map((type) => (
                <button
                  key={type}
                  onClick={() => setReportType(type)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    reportType === type
                      ? 'border-primary-600 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-center">
                    <p className={`font-semibold capitalize ${
                      reportType === type ? 'text-primary-600' : 'text-gray-900'
                    }`}>
                      {type}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {type === 'daily' && 'Single day report'}
                      {type === 'weekly' && 'Last 7 days'}
                      {type === 'monthly' && 'Full month data'}
                      {type === 'custom' && 'Select date range'}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Date Selection */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {reportType === 'custom' ? 'Start Date' : 'Date'}
              </label>
              <input
                type="date"
                value={dateRange.start}
                onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            {reportType === 'custom' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                <input
                  type="date"
                  value={dateRange.end}
                  onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            )}
          </div>

          {/* Class Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Select Class/Student</label>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Classes</option>
              <optgroup label="Classes">
                <option value="10-A">10-A</option>
                <option value="10-B">10-B</option>
                <option value="11-A">11-A</option>
                <option value="11-B">11-B</option>
                <option value="12-A">12-A</option>
              </optgroup>
            </select>
          </div>

          {/* Format Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Export Format</label>
            <div className="flex space-x-4">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input type="radio" name="format" value="pdf" defaultChecked className="text-primary-600 focus:ring-primary-500" />
                <span className="text-gray-700">PDF Document</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input type="radio" name="format" value="excel" className="text-primary-600 focus:ring-primary-500" />
                <span className="text-gray-700">Excel Spreadsheet</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input type="radio" name="format" value="csv" className="text-primary-600 focus:ring-primary-500" />
                <span className="text-gray-700">CSV File</span>
              </label>
            </div>
          </div>

          {/* Include Options */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Include in Report</label>
            <div className="space-y-2">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="text-primary-600 focus:ring-primary-500 rounded" />
                <span className="text-gray-700">Attendance Statistics</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="text-primary-600 focus:ring-primary-500 rounded" />
                <span className="text-gray-700">Student-wise Breakdown</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" className="text-primary-600 focus:ring-primary-500 rounded" />
                <span className="text-gray-700">Charts and Graphs</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" className="text-primary-600 focus:ring-primary-500 rounded" />
                <span className="text-gray-700">Late Arrival Details</span>
              </label>
            </div>
          </div>

          {/* Generate Button */}
          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
            <Button variant="secondary">
              Preview Report
            </Button>
            <Button onClick={handleGenerateReport} variant="primary" size="lg">
              <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Generate & Download Report
            </Button>
          </div>
        </div>
      </div>

      {/* Quick Report Templates */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Report Templates</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <button className="p-6 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all text-left">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-gray-900">Today's Summary</p>
                <p className="text-sm text-gray-500">Quick daily report</p>
              </div>
            </div>
          </button>

          <button className="p-6 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all text-left">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-gray-900">Monthly Overview</p>
                <p className="text-sm text-gray-500">Full month analysis</p>
              </div>
            </div>
          </button>

          <button className="p-6 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all text-left">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-gray-900">Low Attendance Alert</p>
                <p className="text-sm text-gray-500">Students below 75%</p>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Recent Reports */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Reports</h2>
        <div className="space-y-3">
          {recentReports.map((report) => (
            <div key={report.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{report.name}</p>
                  <p className="text-sm text-gray-500">{report.type} • {report.format} • {report.size}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">{report.date}</span>
                <Button variant="outline" size="sm">
                  <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reports;

