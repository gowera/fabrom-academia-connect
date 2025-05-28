
import React, { useState } from "react";
import TeacherSidebar from "./TeacherSidebar";
import TeacherHeader from "./TeacherHeader";
import TeacherChat from "./TeacherChat";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

interface TeacherLayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const TeacherLayout = ({ children, activeTab, onTabChange }: TeacherLayoutProps) => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-900 text-white flex overflow-hidden">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <TeacherSidebar activeTab={activeTab} onTabChange={onTabChange} />
      </div>
      
      {/* Mobile Sidebar */}
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="lg:hidden fixed top-4 left-4 z-50 bg-slate-800">
            <Menu size={20} />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0 w-64 bg-slate-800 border-slate-700">
          <TeacherSidebar activeTab={activeTab} onTabChange={onTabChange} />
        </SheetContent>
      </Sheet>
      
      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <TeacherHeader />
        
        {/* Main content with optional chat panel */}
        <div className="flex-1 flex overflow-hidden">
          {/* Content */}
          <main className="flex-1 p-4 lg:p-6 overflow-y-auto">
            {children}
          </main>
          
          {/* Desktop Chat panel */}
          <div className="hidden xl:block">
            <TeacherChat />
          </div>
          
          {/* Mobile Chat toggle */}
          <Button
            onClick={() => setIsChatOpen(!isChatOpen)}
            className="xl:hidden fixed bottom-4 right-4 z-50 bg-fabrom-primary hover:bg-fabrom-primary/90"
          >
            Chat
          </Button>
          
          {/* Mobile Chat panel */}
          {isChatOpen && (
            <div className="xl:hidden fixed inset-y-0 right-0 w-80 bg-slate-800 border-l border-slate-700 z-40">
              <TeacherChat />
              <Button
                onClick={() => setIsChatOpen(false)}
                variant="ghost"
                className="absolute top-4 right-4"
              >
                ×
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeacherLayout;
