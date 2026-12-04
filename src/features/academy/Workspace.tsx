import { useEffect, useState } from 'react';
import { Link, NavLink, Navigate, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, BookOpen, CalendarDays, ClipboardCheck, Award, Bell, UserRound, LogOut, Menu, X, ArrowUpRight, TrendingUp, Library, MessagesSquare } from './GoogleIcons';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { useAcademyAuth } from './AuthContext';
import { Logo, usePageTitle } from './Shared';

const links = [
  ['tableau-de-bord', 'Tableau de bord', LayoutDashboard],
  ['formations', 'Mes formations', BookOpen],
  ['calendrier', 'Calendrier', CalendarDays],
  ['evaluations', 'Évaluations', ClipboardCheck],
  ['progression', 'Ma progression', TrendingUp],
  ['certificats', 'Mes certificats', Award],
  ['notifications', 'Notifications', Bell],
  ['bibliotheque', 'Bibliothèque', Library],
  ['messages', 'Messagerie', MessagesSquare],
  ['profil', 'Mon profil', UserRound],
] as const;

export function StudentWorkspace() {
  const { student, logout } = useAcademyAuth();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const location = useLocation();
  usePageTitle('Espace étudiant', true);
  useEffect(() => { setOpen(false); }, [location.pathname]);
  if (!student) return <Navigate to="/espace-etudiant/connexion" replace state={{ from: location.pathname }} />;
  const current = links.find(([path]) => location.pathname.includes(`/${path}`));
  const name = student.first_name || student.display_name || student.last_name;
  return <div className="academy-workspace">
    <aside className={`academy-sidebar ${open ? 'is-open' : ''}`} aria-label="Menu étudiant">
      <Logo />
      <p className="text-xs text-muted-foreground mt-7 px-3">MON APPRENTISSAGE</p>
      <nav aria-label="Navigation étudiant">{links.map(([path, label, Icon]) => <NavLink key={path} to={`/espace-etudiant/${path}`}><Icon size={18} className="shrink-0" /><span>{label}</span></NavLink>)}</nav>
      <div className="pt-5 border-t border-sidebar-border space-y-2">
        <Button asChild variant="ghost" className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground"><Link to="/formations">Explorer les formations <ArrowUpRight size={16} /></Link></Button>
        <Button variant="ghost" className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground" disabled={busy} onClick={async () => { setBusy(true); try { await logout(); } catch (error) { toast.error(error instanceof Error ? error.message : 'La déconnexion du service a échoué. Votre session locale a été fermée.'); } finally { setBusy(false); } }}><LogOut size={17} />{busy ? 'Déconnexion…' : 'Se déconnecter'}</Button>
      </div>
    </aside>
    <div className="academy-workspace-body">
      <header className="academy-workspace-header">
        <div className="flex items-center gap-3 min-w-0"><Button variant="ghost" size="icon" className="md:hidden shrink-0" aria-label={open ? 'Fermer le menu étudiant' : 'Ouvrir le menu étudiant'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button><div className="md:hidden"><Logo compact /></div><p className="hidden md:block text-sm font-semibold">{current?.[1] || 'Mon parcours'}</p></div>
        <div className="flex items-center gap-3 shrink-0"><Button asChild variant="ghost" size="icon" aria-label="Mes notifications"><Link to="/espace-etudiant/notifications"><Bell size={19} /></Link></Button><Link to="/espace-etudiant/profil" className="flex items-center gap-3"><span className="academy-avatar">{name?.slice(0, 1).toUpperCase()}</span><div className="hidden sm:block"><p className="text-xs font-semibold max-w-40 truncate">{student.display_name || name}</p><p className="text-xs text-muted-foreground mt-1">Étudiant</p></div></Link></div>
      </header>
      <main className="academy-workspace-main"><Outlet /></main>
    </div>
  </div>;
}

export function WorkspaceHeading({ title, description }: { title: string; description?: string }) {
  usePageTitle(title, true);
  return <div className="mb-9"><p className="academy-eyebrow">VOTRE ESPACE ÉTUDIANT</p><h1 className="text-2xl sm:text-3xl leading-tight">{title}</h1>{description && <p className="text-muted-foreground mt-3 text-sm leading-7">{description}</p>}</div>;
}