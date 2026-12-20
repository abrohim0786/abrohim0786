import { useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { DetailModal, type ModalState } from './components/DetailModal';
import { DevicesSection } from './components/DevicesSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { ToolboxSection } from './components/ToolboxSection';
import { PROFILE } from './data/profile';
import { useGitHubProfile } from './hooks/useGitHubProfile';

export function App() {
  const [modal, setModal] = useState<ModalState>({ type: 'none' });
  const { user, repos } = useGitHubProfile(PROFILE.username);

  return (
    <div className="min-h-screen bg-[#07080A] text-[#F4F4F6]">
      <Header />

      <main>
        <Hero />
        <DevicesSection
          onSelectDevice={(device) => setModal({ type: 'device', device })}
        />
        <ProjectsSection
          repos={repos}
          onSelectProject={(project) => setModal({ type: 'project', project })}
        />
        <ToolboxSection />
        <ContactSection
          githubUser={user}
          onOpenReadme={() => setModal({ type: 'readme' })}
        />
      </main>

      <footer className="border-t border-[#222631] bg-[#07080A]">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-6 py-8 text-xs text-[#9CA3B0]">
          <p>@{PROFILE.username} · Mobile-First Cloud CI/CD</p>
          <div className="flex items-center gap-6">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F4F4F6] transition-colors"
            >
              GitHub
            </a>
            <a
              href={PROFILE.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F4F4F6] transition-colors"
            >
              Telegram
            </a>
          </div>
        </div>
      </footer>

      <DetailModal
        modal={modal}
        repos={repos}
        onClose={() => setModal({ type: 'none' })}
      />
    </div>
  );
}

export default App;
