
import React from "react";
import TeacherSidebar from "./TeacherSidebar";
import TeacherHeader from "./TeacherHeader";
import TeacherChat from "./TeacherChat";

interface TeacherLayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const TeacherLayout = ({ children, activeTab, onTabChange }: TeacherLayoutProps) => {
  return (
    <div className="min-h-screen bg-slate-900 text-white flex">
      {/* Sidebar */}
      <TeacherSidebar activeTab={activeTab} onTabChange={onTabChange} />
      
      {/* Main content area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <TeacherHeader />
        
        {/* Main content with chat panel */}
        <div className="flex-1 flex">
          {/* Content */}
          <main className="flex-1 p-6 overflow-y-auto">
            {children}
          </main>
          
          {/* Chat panel */}
          <TeacherChat />
        </div>
      </div>
    </div>
  );
};

export default TeacherLayout;
