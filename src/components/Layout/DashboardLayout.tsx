import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import './dashboardLayout.css'; 

 interface DashboardLayoutProps {
    children?: React.ReactNode;
 }
const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  return (
    <>
      <Header />
      <div className="container">
        <Sidebar />
        <main className="content">{children}</main>
      </div>
    </>
  );
};

export default DashboardLayout;
