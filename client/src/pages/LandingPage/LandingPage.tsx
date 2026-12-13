import "../../styles/css/landing.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { lazy, Suspense, useCallback, useState } from "react";
import ResumeFunction from "./components/ResumeFunction.tsx";
import ProjectsLane from "./components/ProjectsLane.tsx";
import TabBar from "./components/TabBar.tsx";
import StatusBar from "./components/StatusBar.tsx";
import PageSkeleton from "../../utils/PageSkeleton.tsx";
import RouteGate from "../../utils/RouteGate.tsx";
import ResizeHandle from "./components/ResizeHandle.tsx";

const AboutInfo = lazy(() => import("./components/AboutInfo.tsx"));
const NotFound = lazy(() => import("./components/NotFound.tsx"));
const Experience = lazy(() => import("./components/Experience.tsx"));
const Education = lazy(() => import("./components/Education.tsx"));
const Hobbies = lazy(() => import("./components/Hobbies.tsx"));

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

function LandingPage() {
  const [leftW, setLeftW] = useState(300);
  const [rightW, setRightW] = useState(340);
  const resizeLeft = useCallback((d: number) => setLeftW((w) => clamp(w + d, 220, 480)), []);
  const resizeRight = useCallback((d: number) => setRightW((w) => clamp(w - d, 260, 520)), []);

  return (
    <BrowserRouter>
      <div
        className="ide"
        style={{ "--left-w": `${leftW}px`, "--right-w": `${rightW}px` } as React.CSSProperties}
      >
        <TabBar />
        <div className="ide__main">
          <aside className="pane pane--side pane--left" aria-label="Explorer">
            <ResumeFunction />
          </aside>
          <ResizeHandle label="Resize explorer" onResize={resizeLeft} />
          <main className="pane pane--stage" aria-label="Editor">
            <Suspense fallback={<PageSkeleton />}>
              <RouteGate>
              <Routes>
                <Route index element={<AboutInfo />} />
                <Route path="AboutMe" element={<AboutInfo />} />
                <Route path="education" element={<Education />} />
                <Route path="experience" element={<Experience />} />
                <Route path="hobbies" element={<Hobbies />} />
                <Route path="contactme" element={<NotFound />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
              </RouteGate>
            </Suspense>
          </main>
          <ResizeHandle label="Resize projects" onResize={resizeRight} />
          <aside className="pane pane--side pane--right" aria-label="Projects">
            <ProjectsLane />
          </aside>
        </div>
        <StatusBar />
      </div>
    </BrowserRouter>
  );
}

export default LandingPage;
