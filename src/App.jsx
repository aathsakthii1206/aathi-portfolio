import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "./firebase";
import "./vfx-theme.css";
import "./poster.css";
import Preloader from "./components/Preloader";
import VfxEngine from "./components/VfxEngine";
import ThemeSwitcher from "./components/ThemeSwitcher";
import AdminPanel from "./components/AdminPanel";
import PosterLayout from "./components/PosterLayout";

const DEFAULT_ASSETS = {
  heroPhoto: "/profile.png",
  avatarPhoto: "/avatar.png",
  resumeUrl: "/resume.pdf",
  resumeName: "Aathisakthi_T_Resume.pdf",
};

function App() {
  const [isAdmin, setIsAdmin] = useState(
    () => window.location.hash === "#admin"
  );
  const [assets, setAssets] = useState(DEFAULT_ASSETS);

  useEffect(() => {
    const syncHash = () => setIsAdmin(window.location.hash === "#admin");
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  useEffect(() => {
    let unsub = () => {};
    try {
      unsub = onSnapshot(
        collection(db, "portfolio_assets"),
        (snapshot) => {
          const next = { ...DEFAULT_ASSETS };
          snapshot.forEach((docSnap) => {
            const data = docSnap.data();
            if (docSnap.id === "hero" && data.url) next.heroPhoto = data.url;
            if (docSnap.id === "avatar" && data.url) next.avatarPhoto = data.url;
            if (docSnap.id === "resume" && data.url) {
              next.resumeUrl = data.url;
              if (data.fileName) next.resumeName = data.fileName;
            }
          });
          setAssets(next);
        },
        () => {}
      );
    } catch {
      // Safe fallback to local assets
    }
    return () => unsub();
  }, []);

  useEffect(() => {
    if (isAdmin) return;
    const sections = document.querySelectorAll(
      ".section-block, .contact-section"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04 }
    );

    sections.forEach((el) => {
      el.classList.add("reveal-section");
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isAdmin]);

  const exitAdmin = () => {
    window.location.hash = "";
    setIsAdmin(false);
  };

  if (isAdmin) {
    return (
      <>
        <ThemeSwitcher />
        <AdminPanel assets={assets} onExit={exitAdmin} />
      </>
    );
  }

  return (
    <>
      <Preloader />
      <VfxEngine />
      <ThemeSwitcher />
      <main>
        <PosterLayout
          heroPhoto={assets.heroPhoto}
          avatarPhoto={assets.avatarPhoto}
          resumeUrl={assets.resumeUrl}
          resumeName={assets.resumeName}
        />
      </main>
    </>
  );
}

export default App;