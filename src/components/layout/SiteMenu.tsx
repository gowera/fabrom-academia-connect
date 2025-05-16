
import React from "react";
import { Menu } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link } from "react-router-dom";

const SiteMenu = () => {
  return (
    <div className="hidden lg:flex items-center ml-2">
      <DropdownMenu>
        <DropdownMenuTrigger className="focus:outline-none">
          <Menu size={24} className="text-fabrom-primary cursor-pointer" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="bg-white">
          <DropdownMenuItem asChild>
            <Link to="/a-propos" className="cursor-pointer">À propos</Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link to="/formations" className="cursor-pointer">Formation</Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link to="/admission" className="cursor-pointer">Admission</Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link to="/diplomes" className="cursor-pointer">Diplômes</Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link to="/ressources" className="cursor-pointer">Ressources</Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default SiteMenu;
