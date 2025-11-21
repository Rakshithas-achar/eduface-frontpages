import React, { useState } from 'react';
import Table from '../../components/Table/Table';
import Button from '../../components/Button/Button';

const ActivityLogs = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const logs = [
    { id: 1, timestamp: '2024-01-15 11:45 AM', visitor: 'John Doe', action: 'Entry Granted', location: 'Main Gate', type: 'success' },
    { id: 2, timestamp: '2024-01-15 11:42 AM', visitor: 'Unknown', action: 'Entry Denied', location: 'Main Gate', type: 'error' },
    { id: 3, timestamp: '2024-01-15 11:38 AM', visitor: 'Jane Smith', action: 'Entry Granted', location: 'Building A', type: 'success' },
    { id: 4, timestamp: '2024-01-15 11:35 AM', visitor: 'Mike Johnson', action: 'Exit Logged', location: 'Main Gate', type: 'info' },
    { id: 5, timestamp: '2024-01-15 11:30 AM', visitor: 'Unknown', action: 'Entry Denied', location: 'Library', type: 'error' },
    { id: 6, timestamp: '2024-01-15 11:25 AM', visitor: 'Sarah Williams', action: 'Entry Granted', location: 'Cafeteria', type: 'success' },
    { id: 7, timestamp: '2024-01-15 11:20 AM', visitor: 'Tom Brown', action: 'Entry Granted', location: 'Building B', type: 'success' },
    { id: 8, timestamp: '2024-01-15 11:15 AM', visitor: 'System', action: 'Door Auto-Closed', location: 'Main Gate', type: 'warning' },
    { id: 9, timestamp: '2024-01-15 11:10 AM', visitor: 'Emma Davis', action: 'Exit Logged', location: 'Back Exit', type: 'info' },
    { id: 10, timestamp: '2024-01-15 11:05 AM', visitor: 'Unknown', action: 'Entry Denied', location: 'Parking Gate', type: 'error' },
  ];

  const columns = [
    { header: 'Timestamp', accessor: 'timestamp' },
    { header: 'Visitor', accessor: 'visitor' },
    {
      header: 'Action',
      accessor: 'action',
      render: (row) => {
        const typeColors = {
          success: 'text-green-600',
          error: 'text-red-600',
          warning: 'text-yellow-600',
          info: 'text-blue-600',
        };
        return <span className={`font-medium ${typeColors[row.type]}`}>{row.action}</span>;
      },
    },
    { header: 'Location', accessor: 'location' },
    {
      header: 'Type',
      accessor: 'type',
      render: (row) => {
        const typeColors = {
          success: 'bg-green-100 text-green-800',
          error: 'bg-red-100 text-red-800',
          warning: 'bg-yellow-100 text-yellow-800',
          info: 'bg-blue-100 text-blue-800',
        };
        return (
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${typeColors[row.type]}`}>
            {row.type}
          </span>
        );
      },
    },
  ];

  const filteredLogs = selectedFilter === 'all' 
    ? logs 
    : logs.filter(log => log.type === selectedFilter);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Activity Logs</h1>
        <p className="text-gray-600 mt-2">View detailed logs of all security events and access attempts</p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Events</p>
              <p className="text-3xl font-bold text-gray-900">{logs.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Successful</p>
              <p className="text-3xl font-bold text-green-600">
                {logs.filter(l => l.type === 'success').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Denied</p>
              <p className="text-3xl font-bold text-red-600">
                {logs.filter(l => l.type === 'error').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Warnings</p>
              <p className="text-3xl font-bold text-yellow-600">
                {logs.filter(l => l.type === 'warning').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="grid md:grid-cols-5 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
            <input
              type="date"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
              <option value="">All Locations</option>
              <option value="main-gate">Main Gate</option>
              <option value="building-a">Building A</option>
              <option value="library">Library</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Event Type</label>
            <select 
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Types</option>
              <option value="success">Success</option>
              <option value="error">Error</option>
              <option value="warning">Warning</option>
              <option value="info">Info</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <input
              type="text"
              placeholder="Search visitor..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-end">
            <Button variant="outline" className="w-full">
              <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Logs Table */}
      <Table columns={columns} data={filteredLogs} />
    </div>
  );
};

export default ActivityLogs;

