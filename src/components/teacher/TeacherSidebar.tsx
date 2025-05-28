
import React from "react";
import { 
  LayoutDashboard, 
  BookOpen, 
  Plus, 
  Users, 
  MessageSquare, 
  Calendar, 
  FileText, 
  Settings 
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface TeacherSidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const TeacherSidebar = ({ activeTab, onTabChange }: TeacherSidebarProps) => {
  const menuItems = [
    { id: "dashboard", label: "Tableau de bord", icon: LayoutDashboard },
    { id: "courses", label: "Mes cours", icon: BookOpen },
    { id: "add-course", label: "Ajouter un cours", icon: Plus },
    { id: "students", label: "Étudiants", icon: Users },
    { id: "messages", label: "Messages", icon: MessageSquare },
    { id: "calendar", label: "Calendrier", icon: Calendar },
    { id: "exams", label: "Examens", icon: FileText },
    { id: "settings", label: "Paramètres", icon: Settings },
  ];

  return (
    <div className="w-64 bg-slate-800 border-r border-slate-700 flex flex-col h-full">
      {/* Logo */}
      <div className="p-4 lg:p-6 border-b border-slate-700">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 lg:w-12 lg:h-12 flex items-center justify-center border-2 border-fabrom-secondary/30 rounded-lg bg-slate-700/50">
            <img 
              src="/lovable-uploads/2f9987e8-3b8c-4d64-8487-4c7917661aca.png" 
              alt="Université Fabrom" 
              className="w-8 lg:w-10 h-8 lg:h-10 object-contain"
            />
          </div>
          <div className="flex flex-col">
            <div className="flex flex-wrap items-center">
              <span className="font-montserrat font-bold text-white text-sm lg:text-lg">Espace</span>
              <span className="font-montserrat font-bold text-fabrom-secondary text-sm lg:text-lg ml-1 lg:ml-2">Enseignant</span>
            </div>
            <span className="text-xs text-slate-400 hidden lg:block">Université Fabrom</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 lg:p-4 space-y-1 lg:space-y-2 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <Button
              key={item.id}
              variant={isActive ? "secondary" : "ghost"}
              className={`w-full justify-start space-x-2 lg:space-x-3 h-10 lg:h-12 text-left text-sm lg:text-base ${
                isActive 
                  ? "bg-fabrom-primary/20 text-fabrom-secondary border border-fabrom-primary/30" 
                  : "text-slate-300 hover:text-white hover:bg-slate-700"
              }`}
              onClick={() => onTabChange(item.id)}
            >
              <Icon size={18} className="lg:w-5 lg:h-5 flex-shrink-0" />
              <span className="font-medium truncate">{item.label}</span>
            </Button>
          );
        })}
      </nav>
    </div>
  );
};

export default TeacherSidebar;
