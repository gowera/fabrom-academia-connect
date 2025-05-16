
import React from "react";
import { Link } from "react-router-dom";
import SiteMenu from "./SiteMenu";

interface NavLogoProps {
  onClick?: () => void;
}

const NavLogo = ({ onClick }: NavLogoProps) => {
  return (
    <div className="flex items-center">
      <Link to="/" className="flex items-center space-x-2" onClick={onClick}>
        <div className="bg-fabrom-primary text-white p-2 rounded-lg">
          <span className="font-bold text-lg">UF</span>
        </div>
        <div>
          <span className="font-montserrat font-bold text-fabrom-primary text-xl">Université</span>
          <span className="font-montserrat font-bold text-fabrom-secondary text-xl ml-2">Fabrom</span>
        </div>
      </Link>
      <SiteMenu />
    </div>
  );
};

export default NavLogo;
