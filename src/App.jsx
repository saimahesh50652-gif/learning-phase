import React, { useState } from "react";
import Header from "./components/Header";
import MobileNav from "./components/MobileNav";
import Footer from "./components/Footer";
import CommandPalette from "./components/CommandPalette";
import NotificationDrawer from "./components/NotificationDrawer";
import ClinicalCodeAIWidget from "./components/ClinicalCodeAIWidget";
import UserProfileModal from "./components/UserProfileModal";
import AppInstallModal from "./components/AppInstallModal";

// Views
import HomePage from "./components/HomePage";
import CoursesPage from "./components/CoursesPage";
import SasAcademyPage from "./components/SasAcademyPage";
import SqlAcademyPage from "./components/SqlAcademyPage";
import RAcademyPage from "./components/RAcademyPage";
import PythonAcademyPage from "./components/PythonAcademyPage";
import ClinicalAcademyPage from "./components/ClinicalAcademyPage";
import SdtmMasterPage from "./components/SdtmMasterPage";
import AdamAcademyPage from "./components/AdamAcademyPage";
import TlfAcademyPage from "./components/TlfAcademyPage";
import CodeLabPage from "./components/CodeLabPage";
import DataLabPage from "./components/DataLabPage";
import SdtmMappingWorkbench from "./components/SdtmMappingWorkbench";
import AiTutorPage from "./components/AiTutorPage";
import InterviewCenterPage from "./components/InterviewCenterPage";
import ProjectLabPage from "./components/ProjectLabPage";
import ThemeHubPage from "./components/ThemeHubPage";
import DocumentVaultPage from "./components/DocumentVaultPage";
import VideoCenterPage from "./components/VideoCenterPage";
import CareerHubPage from "./components/CareerHubPage";
import GlossaryPage from "./components/GlossaryPage";
import PremiumPage from "./components/PremiumPage";
import DownloadAppPage from "./components/DownloadAppPage";

function App() {
  const [activeView, setActiveView] = useState("home");
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [isInstallOpen, setIsInstallOpen] = useState(false);
  const [isPremium, setIsPremium] = useState(false);
  const [appliedVsTheme, setAppliedVsTheme] = useState("vs-dark-plus");

  const [userProfile, setUserProfile] = useState({
    experience: "Intermediate",
    interests: ["SAS", "SDTM", "ADaM"],
    goal: "Become Clinical SAS Programmer"
  });

  const [bookmarks, setBookmarks] = useState([]);
  const [notes, setNotes] = useState([]);

  const handleToggleBookmark = (item) => {
    if (bookmarks.some(b => b.id === item.id)) {
      setBookmarks(bookmarks.filter(b => b.id !== item.id));
    } else {
      setBookmarks([...bookmarks, item]);
    }
  };

  const handleAddNote = (newNote) => {
    setNotes([...notes, newNote]);
  };

  const handleToggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (isDarkMode) {
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
    }
  };

  const handleApplyVsTheme = (theme) => {
    setAppliedVsTheme(theme.id);
  };

  const renderActiveView = () => {
    switch (activeView) {
      case "home":
        return <HomePage onSelectView={setActiveView} onOpenAI={() => setIsAIOpen(true)} />;
      case "courses":
        return (
          <CoursesPage 
            bookmarks={bookmarks} 
            onToggleBookmark={handleToggleBookmark}
            notes={notes}
            onAddNote={handleAddNote}
          />
        );
      case "sas":
        return <SasAcademyPage onOpenCodeLab={() => setActiveView("code-lab")} />;
      case "sql":
        return <SqlAcademyPage onOpenCodeLab={() => setActiveView("code-lab")} />;
      case "r":
        return <RAcademyPage onOpenCodeLab={() => setActiveView("code-lab")} />;
      case "python":
        return <PythonAcademyPage onOpenCodeLab={() => setActiveView("code-lab")} />;
      case "clinical":
        return <ClinicalAcademyPage onSelectView={setActiveView} />;
      case "sdtm-master":
        return <SdtmMasterPage />;
      case "adam-academy":
        return <AdamAcademyPage />;
      case "tlf-academy":
        return <TlfAcademyPage />;
      case "code-lab":
        return <CodeLabPage />;
      case "data-lab":
        return <DataLabPage />;
      case "mapping-workbench":
        return <SdtmMappingWorkbench />;
      case "ai-tutor":
        return <AiTutorPage />;
      case "interview":
        return <InterviewCenterPage />;
      case "projects":
        return <ProjectLabPage />;
      case "themes":
        return <ThemeHubPage currentAppliedTheme={appliedVsTheme} onApplyTheme={handleApplyVsTheme} />;
      case "documents":
        return <DocumentVaultPage onOpenPremium={() => setActiveView("premium")} />;
      case "videos":
        return <VideoCenterPage />;
      case "career":
        return <CareerHubPage onSelectView={setActiveView} />;
      case "glossary":
        return <GlossaryPage />;
      case "premium":
        return <PremiumPage isPremium={isPremium} onActivatePremium={() => setIsPremium(true)} />;
      case "download-app":
        return <DownloadAppPage />;
      default:
        return <HomePage onSelectView={setActiveView} onOpenAI={() => setIsAIOpen(true)} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col justify-between selection:bg-cyan-500 selection:text-slate-950">
      
      {/* Top Main Navigation Header */}
      <Header
        activeView={activeView}
        setActiveView={setActiveView}
        onOpenSearch={() => setIsSearchOpen(true)}
        onToggleTheme={handleToggleTheme}
        isDarkMode={isDarkMode}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
        onOpenProfile={() => setIsProfileOpen(true)}
        onOpenAI={() => setIsAIOpen(true)}
        onOpenInstall={() => setIsInstallOpen(true)}
        isPremium={isPremium}
      />

      {/* Main View Container */}
      <main className="flex-1">
        {renderActiveView()}
      </main>

      {/* Global Developer Platform Footer */}
      <Footer onSelectView={setActiveView} />

      {/* Sticky Mobile Navigation Bar */}
      <MobileNav
        activeView={activeView}
        setActiveView={setActiveView}
        onOpenProfile={() => setIsProfileOpen(true)}
        onOpenAI={() => setIsAIOpen(true)}
      />

      {/* Ctrl + K Command Palette */}
      <CommandPalette
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectView={setActiveView}
      />

      {/* Notifications Drawer */}
      <NotificationDrawer
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        onSelectView={setActiveView}
      />

      {/* Grounded Floating Clinical Code AI Widget */}
      <ClinicalCodeAIWidget
        isOpen={isAIOpen}
        onClose={() => setIsAIOpen(false)}
        onExpandFull={() => {
          setIsAIOpen(false);
          setActiveView("ai-tutor");
        }}
      />

      {/* User Learning Profile & Badges Modal */}
      <UserProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        userProfile={userProfile}
        onSaveProfile={setUserProfile}
        bookmarks={bookmarks}
        notes={notes}
        isPremium={isPremium}
        onOpenPremium={() => setActiveView("premium")}
      />

      {/* PWA & Android App Install Modal */}
      <AppInstallModal
        isOpen={isInstallOpen}
        onClose={() => setIsInstallOpen(false)}
      />

    </div>
  );
}

export default App;
