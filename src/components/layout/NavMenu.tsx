
import React from "react";
import { Menu, X } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";

interface NavMenuProps {
  isMenuOpen: boolean;
  toggleMenu: () => void;
}

const NavMenu = ({ isMenuOpen, toggleMenu }: NavMenuProps) => {
  return (
    <div className="lg:hidden flex items-center">
      <button onClick={toggleMenu} className="text-fabrom-primary p-2">
        {isMenuOpen ? (
          <X size={24} className="text-fabrom-primary" />
        ) : (
          <Menu size={24} className="text-fabrom-primary" />
        )}
      </button>
      <div className="ml-2 hidden md:block lg:hidden">
        <SidebarTrigger />
      </div>
    </div>
  );
};

export default NavMenu;
