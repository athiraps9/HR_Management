import React from 'react';
import Sidebar from './Sidebar';
import { Outlet } from 'react-router-dom';

const AppLayout = () => {
  return (
    <div className='flex h-screen w-screen bg-gray-50'>
      <Sidebar />
      <main className='flex-1 overflow-y-auto p-6'>
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;