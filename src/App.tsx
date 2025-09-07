
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/SupabaseAuthContext";
import Index from "./pages/Index";
import FormationsPage from "./pages/FormationsPage";
import FormationDetailPage from "./pages/FormationDetailPage";
import StudentDashboardPage from "./pages/StudentDashboardPage";
import StudentLoginPage from "./pages/StudentLoginPage";
import StudentRegistrationPage from "./pages/StudentRegistrationPage";
import TeacherDashboardPage from "./pages/TeacherDashboardPage";
import DiplomasPage from "./pages/DiplomasPage";
import NewsPage from "./pages/NewsPage";
import ContactPage from "./pages/ContactPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/formations" element={<FormationsPage />} />
            <Route path="/formations/:level/:id" element={<FormationDetailPage />} />
            <Route path="/diplomes" element={<DiplomasPage />} />
            <Route path="/actualites" element={<NewsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/espace-etudiant/connexion" element={<StudentLoginPage />} />
            <Route path="/espace-etudiant/inscription" element={<StudentRegistrationPage />} />
            <Route path="/espace-etudiant/tableau-de-bord" element={<StudentDashboardPage />} />
            <Route path="/espace-enseignant/tableau-de-bord" element={<TeacherDashboardPage />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
