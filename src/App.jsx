import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CaseStudy from "./pages/CaseStudy";
import NotFound from "./pages/NotFound";
import Splash from "./components/Splash";

function App() {
  const [splashDone, setSplashDone] = useState(false);

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work/:id" element={<CaseStudy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      {!splashDone && <Splash onDone={() => setSplashDone(true)} />}
    </>
  );
}

export default App;
