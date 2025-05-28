
import React from "react";
import { Search, Bell, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const TeacherHeader = () => {
  return (
    <header className="bg-slate-800 border-b border-slate-700 p-3 lg:p-4">
      <div className="flex items-center justify-between">
        {/* Search bar */}
        <div className="flex-1 max-w-xs lg:max-w-md relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
          <Input
            placeholder="Recherche rapide..."
            className="pl-10 bg-slate-700 border-slate-600 text-white placeholder-slate-400 focus:border-fabrom-primary text-sm"
          />
        </div>

        {/* Right section */}
        <div className="flex items-center space-x-2 lg:space-x-4 ml-4">
          {/* Notifications */}
          <Button variant="ghost" size="icon" className="text-slate-300 hover:text-white hover:bg-slate-700 h-9 w-9 lg:h-10 lg:w-10">
            <Bell size={18} className="lg:w-5 lg:h-5" />
          </Button>

          {/* Profile */}
          <div className="flex items-center space-x-2 lg:space-x-3">
            <div className="w-8 h-8 lg:w-10 lg:h-10 bg-fabrom-primary rounded-full flex items-center justify-center">
              <User size={16} className="lg:w-5 lg:h-5 text-white" />
            </div>
            <div className="text-sm hidden sm:block">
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
