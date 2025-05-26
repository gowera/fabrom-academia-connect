
import React from "react";
import { Link } from "react-router-dom";
import {
  Home,
  BookOpen,
  FileText,
  Calendar,
  MessageSquare,
  Users,
  BarChart3,
  Library,
  User,
  Settings,
  LogOut,
} from "lucide-react";

interface NavigationItem {
  id: string;
  label: string;
  icon: React.ComponentType<any>;
}

interface StudentSidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
  studentName: string;
  studentInitials: string;
  handleLogout: () => void;
}

const StudentSidebar = ({
  sidebarOpen,
  setSidebarOpen,
  activeTab,
  onTabChange,
  studentName,
  studentInitials,
  handleLogout,
}: StudentSidebarProps) => {
  const navigationItems: NavigationItem[] = [
    { id: "dashboard", label: "Tableau de bord", icon: Home },
    { id: "courses", label: "Mes cours", icon: BookOpen },
    { id: "assignments", label: "Devoirs & Examens", icon: FileText },
    { id: "calendar", label: "Calendrier", icon: Calendar },
    { id: "messages", label: "Messages", icon: MessageSquare },
    { id: "forum", label: "Forum", icon: Users },
    { id: "progress", label: "Progression", icon: BarChart3 },
    { id: "library", label: "Bibliothèque", icon: Library },
    { id: "profile", label: "Dossier étudiant", icon: User },
  ];

  return (
    <aside className={`${
      sidebarOpen ? "translate-x-0" : "-translate-x-full"
    } lg:translate-x-0 fixed lg:sticky top-0 left-0 z-40 w-64 h-screen bg-white border-r border-gray-200 transition-transform duration-300 ease-in-out overflow-y-auto`}>
      
      {/* Logo desktop */}
      <div className="hidden lg:block p-6 border-b border-gray-200">
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-10 h-10 flex items-center justify-center">
            <img 
              src="/lovable-uploads/2f9987e8-3b8c-4d64-8487-4c7917661aca.png" 
              alt="Université Fabrom" 
              className="w-8 h-8 object-contain"
            />
          </div>
          <div>
            <span className="font-montserrat font-bold text-fabrom-primary text-lg">
              Université
            </span>
            <span className="font-montserrat font-bold text-fabrom-secondary text-lg ml-1">
              Fabrom
            </span>
          </div>
        </Link>
      </div>

      {/* Profil étudiant */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-fabrom-primary rounded-full flex items-center justify-center text-white font-medium">
            {studentInitials}
          </div>
          <div>
            <div className="font-medium text-fabrom-dark">{studentName}</div>
            <div className="text-xs text-fabrom-dark/60">Étudiant</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-1">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => {
                onTabChange(item.id);
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-left transition-all duration-200 ${
                isActive
                  ? "bg-fabrom-primary text-white shadow-md"
                  : "text-fabrom-dark hover:bg-fabrom-light hover:text-fabrom-primary"
              }`}
            >
              <Icon size={18} />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Actions du bas */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 bg-white">
        <div className="space-y-1">
          <button
            onClick={() => onTabChange("settings")}
            className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-fabrom-dark hover:bg-fabrom-light hover:text-fabrom-primary transition-colors"
          >
            <Settings size={18} />
            <span>Paramètres</span>
          </button>
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-fabrom-dark hover:bg-fabrom-light hover:text-red-600 transition-colors"
          >
            <LogOut size={18} />
            <span>Déconnexion</span>
          </button>
        </div>
      </div>
    </aside>
  );
};

export default StudentSidebar;
