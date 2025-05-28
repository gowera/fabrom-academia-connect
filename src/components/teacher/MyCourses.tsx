
import React from "react";
import { Edit, Eye, Trash2, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const MyCourses = () => {
  const courses = [
    {
      id: 1,
      title: "Mathématiques L1",
      description: "Introduction aux mathématiques fondamentales",
      students: 25,
      progress: 65,
    },
    {
      id: 2,
      title: "Physique L2",
      description: "Mécanique et thermodynamique",
      students: 18,
      progress: 40,
    },
    {
      id: 3,
      title: "Algorithmique L3",
      description: "Structures de données et algorithmes avancés",
      students: 22,
      progress: 80,
    },
    {
      id: 4,
      title: "Chimie L1",
      description: "Chimie générale et organique",
      students: 30,
      progress: 30,
    },
  ];

  return (
    <div className="space-y-4 lg:space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <h1 className="text-2xl lg:text-3xl font-bold text-white">Mes Cours</h1>
        <Button className="bg-fabrom-primary hover:bg-fabrom-primary/90 w-full sm:w-auto">
          Ajouter un cours
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 lg:gap-6">
        {courses.map((course) => (
          <Card key={course.id} className="bg-slate-800 border-slate-700 hover:border-fabrom-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-fabrom-primary/10">
            <CardHeader className="p-4 lg:p-6">
              <CardTitle className="text-white text-base lg:text-lg leading-tight">{course.title}</CardTitle>
              <p className="text-slate-400 text-xs lg:text-sm leading-relaxed">{course.description}</p>
            </CardHeader>
            <CardContent className="p-4 lg:p-6 pt-0">
              <div className="space-y-3 lg:space-y-4">
                <div className="flex items-center text-slate-300">
                  <Users size={14} className="mr-2 flex-shrink-0 lg:w-4 lg:h-4" />
                  <span className="text-xs lg:text-sm">{course.students} étudiants inscrits</span>
                </div>
                
                <div>
                  <div className="flex justify-between text-xs lg:text-sm mb-1">
                    <span className="text-slate-400">Progression</span>
                    <span className="text-fabrom-secondary font-medium">{course.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-1.5 lg:h-2">
                    <div 
                      className="bg-fabrom-secondary h-1.5 lg:h-2 rounded-full transition-all duration-500"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 pt-2">
                  <Button size="sm" variant="outline" className="flex-1 border-slate-600 text-slate-300 hover:text-white hover:bg-slate-700 text-xs lg:text-sm h-8 lg:h-9">
                    <Eye size={12} className="mr-1 lg:w-3.5 lg:h-3.5" />
                    <span className="hidden sm:inline">Voir</span>
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1 border-slate-600 text-slate-300 hover:text-white hover:bg-slate-700 text-xs lg:text-sm h-8 lg:h-9">
                    <Edit size={12} className="mr-1 lg:w-3.5 lg:h-3.5" />
                    <span className="hidden sm:inline">Modifier</span>
                  </Button>
                  <Button size="sm" variant="outline" className="border-red-600 text-red-400 hover:text-red-300 hover:bg-red-900/20 text-xs lg:text-sm h-8 lg:h-9 px-2 lg:px-3">
                    <Trash2 size={12} className="lg:w-3.5 lg:h-3.5" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default MyCourses;
