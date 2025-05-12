
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown, Globe, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";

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

  // Sous-menu pour "À propos"
  const aboutLinks = [
    { name: "Notre histoire", path: "/a-propos#histoire" },
    { name: "Équipe dirigeante", path: "/a-propos#equipe" },
    { name: "Vision & mission", path: "/a-propos#vision" },
  ];

  // Sous-menu pour "Offres de formation"
  const formationLinks = [
    { name: "Licences", path: "/formations/licences" },
    { name: "Masters", path: "/formations/masters" },
    { name: "Doctorats", path: "/formations/doctorats" },
  ];

  // Sous-menu pour "Admission"
  const admissionLinks = [
    { name: "Procédure d'inscription", path: "/admission/procedure" },
    { name: "Frais de scolarité", path: "/admission/frais" },
    { name: "Calendrier académique", path: "/admission/calendrier" },
  ];

  // Sous-menu pour "Ressources"
  const resourceLinks = [
    { name: "Bibliothèque en ligne", path: "/ressources/bibliotheque" },
    { name: "Publications", path: "/ressources/publications" },
    { name: "Recherche", path: "/ressources/recherche" },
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
          <div className="hidden lg:block">
            <NavigationMenu>
              <NavigationMenuList className="flex items-center space-x-1">
                <NavigationMenuItem>
                  <Link to="/" className="nav-link px-4 py-2 block">
                    Accueil
                  </Link>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <NavigationMenuTrigger>À propos</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[300px] gap-1 p-2">
                      {aboutLinks.map((item) => (
                        <li key={item.name}>
                          <NavigationMenuLink asChild>
                            <Link
                              to={item.path}
                              className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                            >
                              <div className="text-sm font-medium leading-none">{item.name}</div>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Formations</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[300px] gap-1 p-2">
                      {formationLinks.map((item) => (
                        <li key={item.name}>
                          <NavigationMenuLink asChild>
                            <Link
                              to={item.path}
                              className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                            >
                              <div className="text-sm font-medium leading-none">{item.name}</div>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Admission</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[300px] gap-1 p-2">
                      {admissionLinks.map((item) => (
                        <li key={item.name}>
                          <NavigationMenuLink asChild>
                            <Link
                              to={item.path}
                              className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                            >
                              <div className="text-sm font-medium leading-none">{item.name}</div>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <Link to="/diplomes" className="nav-link px-4 py-2 block">
                    Diplômes
                  </Link>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Ressources</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[300px] gap-1 p-2">
                      {resourceLinks.map((item) => (
                        <li key={item.name}>
                          <NavigationMenuLink asChild>
                            <Link
                              to={item.path}
                              className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                            >
                              <div className="text-sm font-medium leading-none">{item.name}</div>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <Link to="/actualites" className="nav-link px-4 py-2 block">
                    Actualités
                  </Link>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <Link to="/contact" className="nav-link px-4 py-2 block">
                    Contact
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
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
            <Link to="/" className="block py-2 border-b border-gray-100" onClick={closeMenu}>
              Accueil
            </Link>
            <div className="space-y-2">
              <button
                onClick={() => toggleDropdown("À propos")}
                className="flex items-center justify-between w-full py-2 border-b border-gray-100"
              >
                <span>À propos</span>
                <ChevronDown
                  size={16}
                  className={`transform transition-transform ${
                    activeDropdown === "À propos" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {activeDropdown === "À propos" && (
                <div className="ml-4 space-y-2 py-2">
                  {aboutLinks.map((item) => (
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
            </div>
            <div className="space-y-2">
              <button
                onClick={() => toggleDropdown("Formations")}
                className="flex items-center justify-between w-full py-2 border-b border-gray-100"
              >
                <span>Offres de formation</span>
                <ChevronDown
                  size={16}
                  className={`transform transition-transform ${
                    activeDropdown === "Formations" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {activeDropdown === "Formations" && (
                <div className="ml-4 space-y-2 py-2">
                  {formationLinks.map((item) => (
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
            </div>
            <div className="space-y-2">
              <button
                onClick={() => toggleDropdown("Admission")}
                className="flex items-center justify-between w-full py-2 border-b border-gray-100"
              >
                <span>Admission</span>
                <ChevronDown
                  size={16}
                  className={`transform transition-transform ${
                    activeDropdown === "Admission" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {activeDropdown === "Admission" && (
                <div className="ml-4 space-y-2 py-2">
                  {admissionLinks.map((item) => (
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
            </div>
            <Link to="/diplomes" className="block py-2 border-b border-gray-100" onClick={closeMenu}>
              Diplômes
            </Link>
            <div className="space-y-2">
              <button
                onClick={() => toggleDropdown("Ressources")}
                className="flex items-center justify-between w-full py-2 border-b border-gray-100"
              >
                <span>Ressources</span>
                <ChevronDown
                  size={16}
                  className={`transform transition-transform ${
                    activeDropdown === "Ressources" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {activeDropdown === "Ressources" && (
                <div className="ml-4 space-y-2 py-2">
                  {resourceLinks.map((item) => (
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
            </div>
            <Link to="/actualites" className="block py-2 border-b border-gray-100" onClick={closeMenu}>
              Actualités
            </Link>
            <Link to="/contact" className="block py-2 border-b border-gray-100" onClick={closeMenu}>
              Contact
            </Link>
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
