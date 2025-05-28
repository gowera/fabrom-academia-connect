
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
    <div className="w-64 bg-slate-800 border-r border-slate-700 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-slate-700">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 flex items-center justify-center border-2 border-fabrom-secondary/30 rounded-lg">
            <img 
              src="/lovable-uploads/2f9987e8-3b8c-4d64-8487-4c7917661aca.png" 
              alt="Université Fabrom" 
              className="w-8 h-8 object-contain"
            />
          </div>
          <div>
            <span className="font-montserrat font-bold text-white text-lg">Espace</span>
            <span className="font-montserrat font-bold text-fabrom-secondary text-lg ml-2">Enseignant</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <Button
              key={item.id}
              variant={isActive ? "secondary" : "ghost"}
              className={`w-full justify-start space-x-3 h-12 text-left ${
                isActive 
                  ? "bg-fabrom-primary/20 text-fabrom-secondary border border-fabrom-primary/30" 
                  : "text-slate-300 hover:text-white hover:bg-slate-700"
              }`}
              onClick={() => onTabChange(item.id)}
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </Button>
          );
        })}
      </nav>
    </div>
  );
};

export default TeacherSidebar;
