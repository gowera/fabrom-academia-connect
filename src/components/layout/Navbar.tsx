
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown, Globe, User } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  
  const toggleDropdown = (dropdownName: string) => {
    setActiveDropdown(activeDropdown === dropdownName ? null : dropdownName);
  };

  const closeMenu = () => setIsMenuOpen(false);

  const navLinks = [
    { name: "Accueil", path: "/" },
    {
      name: "À propos",
      path: "/a-propos",
      dropdown: [
        { name: "Notre histoire", path: "/a-propos#histoire" },
        { name: "Équipe dirigeante", path: "/a-propos#equipe" },
        { name: "Vision & mission", path: "/a-propos#vision" },
      ],
    },
    {
      name: "Offres de formation",
      path: "/formations",
      dropdown: [
        { name: "Licences", path: "/formations/licences" },
        { name: "Masters", path: "/formations/masters" },
        { name: "Doctorats", path: "/formations/doctorats" },
      ],
    },
    { name: "Admission", path: "/admission" },
    { name: "Diplômes", path: "/diplomes" },
    { name: "Actualités", path: "/actualites" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-white shadow-md py-2" : "bg-transparent py-4"}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2" onClick={closeMenu}>
            <div className="bg-fabrom-primary text-white p-2 rounded-lg">
              <span className="font-bold text-lg">UF</span>
            </div>
            <div>
              <span className="font-montserrat font-bold text-fabrom-primary text-xl">Université</span>
              <span className="font-montserrat font-bold text-fabrom-secondary text-xl ml-2">Fabrom</span>
            </div>
          </Link>

          {/* Navigation Links - Desktop */}
          <div className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                {link.dropdown ? (
                  <>
                    <button
                      onClick={() => toggleDropdown(link.name)}
                      className="nav-link flex items-center"
                    >
                      {link.name}
                      <ChevronDown size={16} className="ml-1" />
                    </button>
                    {activeDropdown === link.name && (
                      <div className="absolute mt-2 w-56 bg-white rounded-md shadow-lg py-1 z-10">
                        {link.dropdown.map((item) => (
                          <Link
                            key={item.name}
                            to={item.path}
                            className="block px-4 py-2 text-sm text-fabrom-dark hover:bg-fabrom-light hover:text-fabrom-primary"
                            onClick={closeMenu}
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    to={link.path}
                    className="nav-link"
                    onClick={closeMenu}
                  >
                    {link.name}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="hidden lg:flex items-center space-x-3">
            <button className="flex items-center text-fabrom-dark hover:text-fabrom-secondary">
              <Globe size={18} className="mr-1" />
              <span className="text-sm">FR</span>
            </button>
            <div className="h-6 border-r border-gray-300"></div>
            <Link to="/espace-etudiant/connexion">
              <Button className="btn-outline flex items-center">
                <User size={18} className="mr-2" />
                Espace étudiant
              </Button>
            </Link>
            <Link to="/admission">
              <Button className="btn-primary">S'inscrire</Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button onClick={toggleMenu} className="text-fabrom-primary p-2">
              {isMenuOpen ? (
                <X size={24} className="text-fabrom-primary" />
              ) : (
                <Menu size={24} className="text-fabrom-primary" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t">
          <div className="container mx-auto px-4 py-4 space-y-4">
            {navLinks.map((link) => (
              <div key={link.name} className="space-y-2">
                {link.dropdown ? (
                  <>
                    <button
                      onClick={() => toggleDropdown(link.name)}
                      className="flex items-center justify-between w-full py-2 border-b border-gray-100"
                    >
                      <span>{link.name}</span>
                      <ChevronDown
                        size={16}
                        className={`transform transition-transform ${
                          activeDropdown === link.name ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {activeDropdown === link.name && (
                      <div className="ml-4 space-y-2 py-2">
                        {link.dropdown.map((item) => (
                          <Link
                            key={item.name}
                            to={item.path}
                            className="block py-2 text-fabrom-dark hover:text-fabrom-primary"
                            onClick={closeMenu}
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    to={link.path}
                    className="block py-2 border-b border-gray-100"
                    onClick={closeMenu}
                  >
                    {link.name}
                  </Link>
                )}
              </div>
            ))}
            <div className="flex flex-col space-y-3 pt-3">
              <button className="flex items-center justify-center text-fabrom-dark py-2">
                <Globe size={18} className="mr-2" />
                Français
              </button>
              <Link to="/espace-etudiant/connexion" onClick={closeMenu}>
                <Button className="btn-outline w-full flex items-center justify-center">
                  <User size={18} className="mr-2" />
                  Espace étudiant
                </Button>
              </Link>
              <Link to="/admission" onClick={closeMenu}>
                <Button className="btn-primary w-full">S'inscrire</Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
