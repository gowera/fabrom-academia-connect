
import React from "react";
import { Send, MessageSquare } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const TeacherChat = () => {
  const messages = [
    { id: 1, student: "Marie D.", message: "Professeur, pouvez-vous m'expliquer le théorème de Pythagore ?", time: "14:30" },
    { id: 2, student: "Jean L.", message: "Quand aura lieu le prochain examen ?", time: "14:25" },
    { id: 3, student: "Sophie M.", message: "Merci pour le cours d'aujourd'hui !", time: "14:20" },
  ];

  return (
    <div className="w-80 bg-slate-800 border-l border-slate-700 flex flex-col">
      <div className="p-4 border-b border-slate-700">
        <div className="flex items-center space-x-2">
          <MessageSquare className="text-fabrom-secondary" size={20} />
          <h3 className="font-medium text-white">Discussion en direct</h3>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className="bg-slate-700 rounded-lg p-3">
            <div className="flex justify-between items-start mb-2">
              <span className="font-medium text-fabrom-secondary text-sm">{message.student}</span>
              <span className="text-slate-400 text-xs">{message.time}</span>
            </div>
            <p className="text-slate-200 text-sm">{message.message}</p>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-slate-700">
        <div className="flex space-x-2">
          <Input
            placeholder="Tapez votre message..."
            className="flex-1 bg-slate-700 border-slate-600 text-white placeholder-slate-400"
          />
          <Button size="icon" className="bg-fabrom-primary hover:bg-fabrom-primary/90">
            <Send size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TeacherChat;
