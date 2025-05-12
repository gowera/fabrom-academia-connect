
import React from "react";
import { Link } from "react-router-dom";
import {
  Home,
  BookOpen,
  FileText,
  Calendar,
  Bell,
  Settings,
  PieChart,
  Clock,
  Award,
  MessageSquare,
  LogOut,
  User,
  ChevronRight,
  Play,
  Download,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

const StudentDashboardPage = () => {
  const studentName = "Marie Kayembe";
  const studentId = "FAB-2023-0042";
  const program = "Licence en Marketing Digital";
  const currentSemester = "Semestre 3";
  const upcomingExams = 2;
  const unreadMessages = 3;
  const overallProgress = 67;

  const currentCourses = [
    {
      id: 1,
      title: "Marketing Stratégique",
      progress: 85,
      nextLesson: "Analyse SWOT",
      nextLessonDate: "Aujourd'hui, 14:00",
      status: "En cours",
    },
    {
      id: 2,
      title: "Techniques de Communication",
      progress: 42,
      nextLesson: "Communication de crise",
      nextLessonDate: "Demain, 10:30",
      status: "En cours",
    },
    {
      id: 3,
      title: "E-commerce et Vente en Ligne",
      progress: 26,
      nextLesson: "Stratégies de conversion",
      nextLessonDate: "26 mai, 14:00",
      status: "En cours",
    },
    {
      id: 4,
      title: "Analyse de données marketing",
      progress: 60,
      nextLesson: "Interprétation des KPIs",
      nextLessonDate: "28 mai, 15:30",
      status: "En cours",
    },
  ];

  const upcomingEvents = [
    {
      title: "Examen: Marketing Stratégique",
      date: "30 mai 2025",
      time: "14:00 - 16:00",
      type: "exam",
    },
    {
      title: "Rendu de projet: Plan marketing",
      date: "2 juin 2025",
      time: "23:59",
      type: "assignment",
    },
    {
      title: "Webinaire: Tendances marketing 2025",
      date: "5 juin 2025",
      time: "18:00 - 19:30",
      type: "webinar",
    },
    {
      title: "Session de questions-réponses",
      date: "8 juin 2025",
      time: "16:00 - 17:00",
      type: "qa",
    },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-fabrom-primary text-white hidden md:block">
        <div className="p-5 border-b border-blue-900">
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-white text-fabrom-primary p-1 rounded">
              <span className="font-bold text-sm">UF</span>
            </div>
            <div>
              <span className="font-montserrat font-bold text-white text-lg">
                Université
              </span>
              <span className="font-montserrat font-bold text-fabrom-secondary text-lg ml-1">
                Fabrom
              </span>
            </div>
          </Link>
        </div>

        <div className="p-5">
          <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-blue-900">
            <div className="w-10 h-10 bg-fabrom-secondary rounded-full flex items-center justify-center">
              <User size={20} />
            </div>
            <div>
              <div className="font-medium">{studentName}</div>
              <div className="text-xs text-white/70">ID: {studentId}</div>
            </div>
          </div>

          <nav className="space-y-1">
            <a href="#" className="sidebar-link active flex items-center space-x-3 text-white bg-white/10 p-3 rounded-md">
              <Home size={18} />
              <span>Tableau de bord</span>
            </a>
            <a href="#" className="sidebar-link flex items-center space-x-3 text-white/70 hover:text-white p-3 rounded-md hover:bg-white/5">
              <BookOpen size={18} />
              <span>Mes cours</span>
            </a>
            <a href="#" className="sidebar-link flex items-center space-x-3 text-white/70 hover:text-white p-3 rounded-md hover:bg-white/5">
              <Calendar size={18} />
              <span>Planning</span>
            </a>
            <a href="#" className="sidebar-link flex items-center space-x-3 text-white/70 hover:text-white p-3 rounded-md hover:bg-white/5">
              <FileText size={18} />
              <span>Devoirs & Examens</span>
            </a>
            <a href="#" className="sidebar-link flex items-center space-x-3 text-white/70 hover:text-white p-3 rounded-md hover:bg-white/5">
              <PieChart size={18} />
              <span>Notes & Résultats</span>
            </a>
            <a href="#" className="sidebar-link flex items-center space-x-3 text-white/70 hover:text-white p-3 rounded-md hover:bg-white/5">
              <MessageSquare size={18} />
              <span>Messages</span>
              {unreadMessages > 0 && (
                <span className="bg-fabrom-secondary text-white text-xs px-2 py-0.5 rounded-full ml-auto">
                  {unreadMessages}
                </span>
              )}
            </a>
          </nav>

          <div className="mt-8 pt-6 border-t border-blue-900">
            <a href="#" className="sidebar-link flex items-center space-x-3 text-white/70 hover:text-white p-2 rounded-md hover:bg-white/5">
              <Settings size={18} />
              <span>Paramètres</span>
            </a>
            <a href="#" className="sidebar-link flex items-center space-x-3 text-white/70 hover:text-white p-2 rounded-md hover:bg-white/5">
              <LogOut size={18} />
              <span>Déconnexion</span>
            </a>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm p-4 flex justify-between items-center">
          <div>
            <h1 className="text-xl font-semibold text-fabrom-primary">
              Tableau de bord
            </h1>
            <div className="text-sm text-gray-500">
              {program} | {currentSemester}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-500 hover:text-fabrom-primary hover:bg-gray-100 rounded-full relative">
              <Bell size={20} />
              {upcomingExams > 0 && (
                <span className="absolute top-0 right-0 bg-fabrom-secondary text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
                  {upcomingExams}
                </span>
              )}
            </button>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-fabrom-primary rounded-full flex items-center justify-center text-white">
                <User size={16} />
              </div>
              <span className="text-sm font-medium hidden sm:inline">
                {studentName}
              </span>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-6">
          {/* Welcome Section */}
          <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-fabrom-primary mb-2">
                  Bonjour, {studentName.split(" ")[0]} 👋
                </h2>
                <p className="text-gray-600">
                  Bienvenue dans votre espace étudiant. Continuez votre parcours académique !
                </p>
              </div>
              <div className="mt-4 md:mt-0">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-sm text-gray-500">Progression générale:</span>
                  <span className="font-medium">{overallProgress}%</span>
                </div>
                <div className="w-48 md:w-64">
                  <Progress value={overallProgress} className="h-2" />
                </div>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-white p-6 rounded-lg shadow-sm flex items-start">
              <div className="w-12 h-12 bg-fabrom-primary/10 rounded-full flex items-center justify-center mr-4">
                <BookOpen size={24} className="text-fabrom-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">4 cours</h3>
                <p className="text-sm text-gray-500">en cours ce semestre</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm flex items-start">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                <Award size={24} className="text-green-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">12 crédits</h3>
                <p className="text-sm text-gray-500">validés ce semestre</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm flex items-start">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mr-4">
                <Clock size={24} className="text-amber-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">24h30</h3>
                <p className="text-sm text-gray-500">de cours cette semaine</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Current Courses */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-sm">
                <div className="p-6 border-b">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold">Mes cours en cours</h3>
                    <a href="#" className="text-fabrom-secondary hover:underline text-sm">
                      Voir tout
                    </a>
                  </div>
                </div>

                <div className="divide-y">
                  {currentCourses.map((course) => (
                    <div key={course.id} className="p-4 hover:bg-gray-50">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium text-fabrom-primary">
                          {course.title}
                        </h4>
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${
                            course.status === "En cours"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-green-100 text-green-700"
                          }`}
                        >
                          {course.status}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
                        <span>Progression: {course.progress}%</span>
                        <span>Prochaine leçon: {course.nextLessonDate}</span>
                      </div>
                      <div className="mb-3">
                        <Progress value={course.progress} className="h-1.5" />
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-500">
                          {course.nextLesson}
                        </span>
                        <Button size="sm" className="h-8 bg-fabrom-primary hover:bg-fabrom-primary/90">
                          <Play size={14} className="mr-1" /> Continuer
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Upcoming Events */}
            <div>
              <div className="bg-white rounded-lg shadow-sm h-full">
                <div className="p-6 border-b">
                  <h3 className="text-lg font-semibold">Événements à venir</h3>
                </div>

                <div className="divide-y">
                  {upcomingEvents.map((event, index) => (
                    <div key={index} className="p-4 hover:bg-gray-50">
                      <div className="flex items-start">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 flex-shrink-0 ${
                            event.type === "exam"
                              ? "bg-red-100 text-red-600"
                              : event.type === "webinar"
                              ? "bg-purple-100 text-purple-600"
                              : event.type === "assignment"
                              ? "bg-amber-100 text-amber-600"
                              : "bg-green-100 text-green-600"
                          }`}
                        >
                          {event.type === "exam" ? (
                            <AlertCircle size={18} />
                          ) : event.type === "webinar" ? (
                            <Play size={18} />
                          ) : event.type === "assignment" ? (
                            <FileText size={18} />
                          ) : (
                            <MessageSquare size={18} />
                          )}
                        </div>
                        <div>
                          <h4 className="font-medium text-sm">{event.title}</h4>
                          <div className="text-xs text-gray-500 mt-1">
                            {event.date} • {event.time}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4">
                  <Button variant="outline" className="w-full">
                    <Calendar size={16} className="mr-2" />
                    Voir le calendrier complet
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Resources */}
          <div className="mt-6">
            <div className="bg-white rounded-lg shadow-sm">
              <div className="p-6 border-b">
                <h3 className="text-lg font-semibold">Ressources récentes</h3>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="border rounded-lg p-4 hover:border-fabrom-secondary/30 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-red-100 rounded flex items-center justify-center mr-3">
                          <span className="text-red-700 text-xs font-medium">PDF</span>
                        </div>
                        <h4 className="font-medium text-sm">Cours: Fondamentaux du marketing digital</h4>
                      </div>
                    </div>
                    <div className="text-xs text-gray-500 ml-11">
                      Mis à jour le 10 mai 2025
                    </div>
                    <div className="flex justify-end mt-3">
                      <Button variant="ghost" size="sm" className="h-8 text-fabrom-primary">
                        <Download size={14} className="mr-1" /> Télécharger
                      </Button>
                    </div>
                  </div>

                  <div className="border rounded-lg p-4 hover:border-fabrom-secondary/30 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center mr-3">
                          <span className="text-blue-700 text-xs font-medium">PPT</span>
                        </div>
                        <h4 className="font-medium text-sm">Présentation: Stratégies de contenu</h4>
                      </div>
                    </div>
                    <div className="text-xs text-gray-500 ml-11">
                      Mis à jour le 8 mai 2025
                    </div>
                    <div className="flex justify-end mt-3">
                      <Button variant="ghost" size="sm" className="h-8 text-fabrom-primary">
                        <Download size={14} className="mr-1" /> Télécharger
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default StudentDashboardPage;
