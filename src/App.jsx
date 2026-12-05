import { useLayoutEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import CaseStudy from "./pages/CaseStudy";
import NotFound from "./pages/NotFound";
import Splash from "./components/Splash";
import ProfileChooser from "./components/ProfileChooser";
import EasterEggs from "./components/easter/EasterEggs";

function ScrollToTop() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  const [splashDone, setSplashDone] = useState(false);

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work/:id" element={<CaseStudy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <ProfileChooser ready={splashDone} />
      <EasterEggs />
      {!splashDone && <Splash onDone={() => setSplashDone(true)} />}
    </>
  );
}

export default App;
