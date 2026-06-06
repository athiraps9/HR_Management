import { useState } from 'react'
import Dashboard from './pages/Dashboard';
import Sidebar from './components/layout/Sidebar';
import Employees from './pages/Employees';
import Departments from './pages/Departments';
import Attendance from './pages/Attendance';
import Settings from './pages/Settings';
import AppLayout from './components/layout/AppLayout';
import Payroll from './pages/Payroll';
import { BrowserRouter as Router, Routes, Route, BrowserRouter ,Navigate} from 'react-router-dom';

function App() {

  return (
    <>
    <BrowserRouter> 
  <Routes>  
    <Route path="/" element={<AppLayout />} />  
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/departments" element={<Departments />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/payroll" element={<Payroll />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/"/>} />
    
  </Routes>
  </BrowserRouter>
    </>
  )
}

export default App
