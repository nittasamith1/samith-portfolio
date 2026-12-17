import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import ResumeModal from '../common/ResumeModal';

export default function Layout() {
  const { pathname } = useLocation();
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="app-container relative">
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main key={pathname} className="main-content relative z-10 swiss-page-enter">
        <Outlet context={{ onOpenResume: () => setResumeOpen(true) }} />
      </main>

      <Footer />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
