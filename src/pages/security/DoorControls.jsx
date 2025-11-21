import React, { useState } from 'react';
import Button from '../../components/Button/Button';

const DoorControls = () => {
  const [doors, setDoors] = useState([
    { id: 1, name: 'Main Gate', location: 'Entrance', status: 'closed', autoLock: true },
    { id: 2, name: 'Building A - Main', location: 'Academic Block', status: 'open', autoLock: true },
    { id: 3, name: 'Building A - Side', location: 'Academic Block', status: 'closed', autoLock: false },
    { id: 4, name: 'Library Entrance', location: 'Library', status: 'open', autoLock: true },
    { id: 5, name: 'Back Exit', location: 'Exit Point', status: 'closed', autoLock: true },
    { id: 6, name: 'Parking Gate', location: 'Parking Area', status: 'closed', autoLock: false },
  ]);

  const handleToggleDoor = (doorId) => {
    setDoors(doors.map(door => 
      door.id === doorId 
        ? { ...door, status: door.status === 'open' ? 'closed' : 'open' }
        : door
    ));
  };

  const handleToggleAutoLock = (doorId) => {
    setDoors(doors.map(door => 
      door.id === doorId 
        ? { ...door, autoLock: !door.autoLock }
        : door
    ));
  };

  const handleOpenAll = () => {
    if (confirm('Are you sure you want to open ALL doors?')) {
      setDoors(doors.map(door => ({ ...door, status: 'open' })));
    }
  };

  const handleCloseAll = () => {
    if (confirm('Are you sure you want to close ALL doors?')) {
      setDoors(doors.map(door => ({ ...door, status: 'closed' })));
    }
  };

  const handleEmergencyLockdown = () => {
    if (confirm('EMERGENCY LOCKDOWN: This will close and lock all doors immediately. Continue?')) {
      setDoors(doors.map(door => ({ ...door, status: 'closed', autoLock: true })));
      alert('Emergency lockdown activated. All doors are now closed and locked.');
    }
  };

  const openDoorsCount = doors.filter(d => d.status === 'open').length;
  const closedDoorsCount = doors.filter(d => d.status === 'closed').length;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Door Access Control</h1>
        <p className="text-gray-600 mt-2">Monitor and control all campus entry and exit points</p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Doors</p>
              <p className="text-3xl font-bold text-gray-900">{doors.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Open</p>
              <p className="text-3xl font-bold text-green-600">{openDoorsCount}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Closed</p>
              <p className="text-3xl font-bold text-red-600">{closedDoorsCount}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Master Controls */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Master Controls</h2>
        <div className="flex flex-wrap gap-4">
          <Button onClick={handleOpenAll} variant="success" size="lg">
            <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
            </svg>
            Open All Doors
          </Button>
          <Button onClick={handleCloseAll} variant="secondary" size="lg">
            <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Close All Doors
          </Button>
          <Button onClick={handleEmergencyLockdown} variant="danger" size="lg">
            <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            Emergency Lockdown
          </Button>
        </div>
      </div>

      {/* Individual Door Controls */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Individual Door Controls</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {doors.map((door) => (
            <div key={door.id} className="border-2 border-gray-200 rounded-lg p-6 hover:border-primary-300 transition-colors">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{door.name}</h3>
                  <p className="text-sm text-gray-600">{door.location}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  door.status === 'open' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {door.status.toUpperCase()}
                </span>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-700">Auto-lock enabled</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={door.autoLock}
                      onChange={() => handleToggleAutoLock(door.id)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                  </label>
                </div>
              </div>

              <div className="flex space-x-3">
                <Button
                  onClick={() => handleToggleDoor(door.id)}
                  variant={door.status === 'open' ? 'danger' : 'success'}
                  className="flex-1"
                >
                  {door.status === 'open' ? 'Close Door' : 'Open Door'}
                </Button>
                <Button variant="outline">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                  </svg>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DoorControls;

