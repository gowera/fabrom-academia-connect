
import React from "react";
import { Search, Bell, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const TeacherHeader = () => {
  return (
    <header className="bg-slate-800 border-b border-slate-700 p-4">
      <div className="flex items-center justify-between">
        {/* Search bar */}
        <div className="flex-1 max-w-md relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
          <Input
            placeholder="Recherche rapide..."
            className="pl-10 bg-slate-700 border-slate-600 text-white placeholder-slate-400 focus:border-fabrom-primary"
          />
        </div>

        {/* Right section */}
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <Button variant="ghost" size="icon" className="text-slate-300 hover:text-white hover:bg-slate-700">
            <Bell size={20} />
          </Button>

          {/* Profile */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-fabrom-primary rounded-full flex items-center justify-center">
              <User size={20} className="text-white" />
            </div>
            <div className="text-sm">
              <p className="font-medium text-white">Professeur Oredy</p>
              <p className="text-slate-400">En ligne</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TeacherHeader;
