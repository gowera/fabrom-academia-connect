
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import StudentHeader from "./StudentHeader";
import StudentSidebar from "./StudentSidebar";

interface StudentLayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const StudentLayout = ({ children, activeTab, onTabChange }: StudentLayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const unreadNotifications = 3;

  const handleLogout = async () => {
    try {
      await logout();
      toast({
        title: "Déconnexion réussie",
        description: "À bientôt !",
      });
      navigate("/");
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de se déconnecter",
        variant: "destructive",
      });
    }
  };

  const studentName = user?.displayName || user?.email?.split('@')[0] || "Étudiant";
  const studentInitials = studentName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  return (
    <div className="min-h-screen bg-fabrom-light overflow-x-hidden">
      {/* Header mobile */}
      <StudentHeader
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        unreadNotifications={unreadNotifications}
        studentName={studentName}
        studentInitials={studentInitials}
        isMobile={true}
      />

      <div className="flex">
        {/* Sidebar */}
        <StudentSidebar
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          activeTab={activeTab}
          onTabChange={onTabChange}
          studentName={studentName}
          studentInitials={studentInitials}
          handleLogout={handleLogout}
        />

        {/* Overlay mobile */}
        {sidebarOpen && (
          <div
            className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Contenu principal */}
        <main className="flex-1 min-h-screen">
          {/* Header desktop */}
          <StudentHeader
            sidebarOpen={sidebarOpen}
            setSidebarOpen={setSidebarOpen}
            unreadNotifications={unreadNotifications}
            studentName={studentName}
            studentInitials={studentInitials}
            isMobile={false}
          />

          {/* Contenu */}
          <div className="p-4 lg:p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default StudentLayout;
