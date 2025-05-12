
import React from "react";
import { Link } from "react-router-dom";

interface NavLogoProps {
  onClick?: () => void;
}

const NavLogo = ({ onClick }: NavLogoProps) => {
  return (
    <Link to="/" className="flex items-center space-x-2" onClick={onClick}>
      <div className="bg-fabrom-primary text-white p-2 rounded-lg">
        <span className="font-bold text-lg">UF</span>
      </div>
      <div>
        <span className="font-montserrat font-bold text-fabrom-primary text-xl">Université</span>
        <span className="font-montserrat font-bold text-fabrom-secondary text-xl ml-2">Fabrom</span>
      </div>
    </Link>
  );
};

export default NavLogo;
