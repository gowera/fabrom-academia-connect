import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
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
  Bell,
  Search,
  Menu,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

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

  const navigationItems = [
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
    <div className="min-h-screen bg-fabrom-light overflow-x-hidden">
      {/* Header mobile */}
      <header className="lg:hidden bg-white shadow-sm border-b border-gray-200 p-4 sticky top-0 z-50">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 flex items-center justify-center">
              <img 
                src="/lovable-uploads/2f9987e8-3b8c-4d64-8487-4c7917661aca.png" 
                alt="Université Fabrom" 
                className="w-6 h-6 object-contain"
              />
            </div>
            <div>
              <span className="font-montserrat font-bold text-fabrom-primary text-sm">
                Université
              </span>
              <span className="font-montserrat font-bold text-fabrom-secondary text-sm ml-1">
                Fabrom
              </span>
            </div>
          </Link>
          
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="sm" className="relative">
              <Bell size={18} />
              {unreadNotifications > 0 && (
                <span className="absolute -top-1 -right-1 bg-fabrom-secondary text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {unreadNotifications}
                </span>
              )}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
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
          <header className="hidden lg:block bg-white shadow-sm border-b border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-xl font-montserrat font-bold text-fabrom-primary">
                  Espace Étudiant
                </h1>
                <p className="text-sm text-fabrom-dark/60 mt-1">
                  Gérez vos cours, devoirs et progressez dans votre formation
                </p>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-fabrom-dark/40" size={16} />
                  <input
                    type="text"
                    placeholder="Rechercher..."
                    className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-fabrom-primary focus:ring-1 focus:ring-fabrom-primary"
                  />
                </div>
                
                <Button variant="ghost" className="relative">
                  <Bell size={18} />
                  {unreadNotifications > 0 && (
                    <span className="absolute -top-1 -right-1 bg-fabrom-secondary text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                      {unreadNotifications}
                    </span>
                  )}
                </Button>
                
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-fabrom-primary rounded-full flex items-center justify-center text-white font-medium text-sm">
                    {studentInitials}
                  </div>
                  <span className="text-sm font-medium text-fabrom-dark">
                    {studentName}
                  </span>
                </div>
              </div>
            </div>
          </header>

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
