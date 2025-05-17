
import React from "react";
import { useNavbarState } from "./useNavbarState";
import NavLogo from "./NavLogo";
import NavLinks from "./NavLinks";
import NavActions from "./NavActions";
import NavMenu from "./NavMenu";
import MobileNavbar from "./MobileNavbar";
import { aboutLinks, formationLinks, admissionLinks, resourceLinks } from "./navData";

const Navbar = () => {
  const { 
    isMenuOpen, 
    isScrolled, 
    activeDropdown, 
    toggleMenu, 
    toggleDropdown, 
    closeMenu 
  } = useNavbarState();

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-white shadow-md py-2" : "bg-transparent py-4"}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <NavLogo onClick={closeMenu} />

          {/* Navigation Links - Desktop */}
          <div className="hidden lg:block">
            <NavLinks 
              aboutLinks={aboutLinks}
              formationLinks={formationLinks}
              admissionLinks={admissionLinks}
              resourceLinks={resourceLinks}
            />
          </div>

          {/* Actions */}
          <NavActions />

          {/* Mobile menu button */}
          <NavMenu isMenuOpen={isMenuOpen} toggleMenu={toggleMenu} />
        </div>
      </div>

      {/* Mobile Navigation */}
      <MobileNavbar 
        isMenuOpen={isMenuOpen}
        activeDropdown={activeDropdown}
        toggleDropdown={toggleDropdown}
        closeMenu={closeMenu}
      />
      
      {/* Add custom CSS for yellow text before scrolling */}
      <style jsx="true">{`
        nav:not(.bg-white) .nav-link {
          color: #fef08a !important; /* Tailwind yellow-200 */
        }
        
        nav:not(.bg-white) .text-fabrom-dark {
          color: #fef08a !important;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
