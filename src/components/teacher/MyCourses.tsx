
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
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-white">Mes Cours</h1>
        <Button className="bg-fabrom-primary hover:bg-fabrom-primary/90">
          Ajouter un cours
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <Card key={course.id} className="bg-slate-800 border-slate-700 hover:border-fabrom-primary/50 transition-all">
            <CardHeader>
              <CardTitle className="text-white text-lg">{course.title}</CardTitle>
              <p className="text-slate-400 text-sm">{course.description}</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center text-slate-300">
                  <Users size={16} className="mr-2" />
                  <span className="text-sm">{course.students} étudiants inscrits</span>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-400">Progression</span>
                    <span className="text-fabrom-secondary">{course.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div 
                      className="bg-fabrom-secondary h-2 rounded-full transition-all"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex space-x-2 pt-2">
                  <Button size="sm" variant="outline" className="flex-1 border-slate-600 text-slate-300 hover:text-white">
                    <Eye size={14} className="mr-1" />
                    Voir
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1 border-slate-600 text-slate-300 hover:text-white">
                    <Edit size={14} className="mr-1" />
                    Modifier
                  </Button>
                  <Button size="sm" variant="outline" className="border-red-600 text-red-400 hover:text-red-300">
                    <Trash2 size={14} />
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
