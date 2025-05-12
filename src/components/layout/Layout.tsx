
import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { useLocation } from "react-router-dom";
import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarTrigger, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import { Home, BookOpen, GraduationCap, FileText, BookMarked, Phone } from "lucide-react";
import NavLogo from "./NavLogo";
import { useSidebar } from "@/components/ui/sidebar";
import { Link } from "react-router-dom";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  return (
    <SidebarProvider>
      <div className="flex flex-col min-h-screen w-full">
        <Navbar />
        <div className="flex flex-1">
          <DesktopSidebar />
          <div className={`flex-grow ${isHomePage ? "" : "pt-20"}`}>
            <main className="flex-grow">{children}</main>
          </div>
        </div>
        <Footer />
      </div>
    </SidebarProvider>
  );
};

const DesktopSidebar = () => {
  const { toggleSidebar } = useSidebar();
  
  const sidebarItems = [
    { name: "Accueil", path: "/", icon: Home },
    { name: "Formations", path: "/formations", icon: BookOpen },
    { name: "Admission", path: "/admission", icon: GraduationCap },
    { name: "Diplômes", path: "/diplomes", icon: FileText },
    { name: "Actualités", path: "/actualites", icon: BookMarked },
    { name: "Contact", path: "/contact", icon: Phone }
  ];

  return (
    <Sidebar variant="floating" collapsible="icon">
      <SidebarHeader>
        <div className="hidden lg:flex justify-center p-2">
          <NavLogo onClick={toggleSidebar} />
        </div>
        <div className="lg:hidden flex justify-center p-2">
          <SidebarTrigger />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {sidebarItems.map((item) => (
            <SidebarMenuItem key={item.name}>
              <SidebarMenuButton asChild tooltip={item.name}>
                <Link to={item.path}>
                  <item.icon />
                  <span>{item.name}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
};

export default Layout;
