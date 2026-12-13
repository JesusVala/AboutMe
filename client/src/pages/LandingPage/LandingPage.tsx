import "../../styles/css/landing.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";
import TabBar from "./components/TabBar.tsx";
import Pond from "../../components/Pond.tsx";
import CommandBar from "./components/CommandBar.tsx";
import PageSkeleton from "../../utils/PageSkeleton.tsx";

const NotFound = lazy(() => import("./components/NotFound.tsx"));
const Work = lazy(() => import("./components/Work.tsx"));
const Contact = lazy(() => import("./components/Contact.tsx"));
const Home = lazy(() => import("./components/Home.tsx"));
const Demo = lazy(() => import("./components/Demo.tsx"));

function LandingPage() {
  return (
    <BrowserRouter>
      <div className="shell">
        <Pond />
        <a className="skip" href="#main">Skip to content</a>
        <TabBar />
        <main id="main" className="stage">
          <Suspense fallback={<PageSkeleton />}>
            <Routes>
              <Route index element={<Home />} />
              {/* the four profile pages are sections of Home; these routes only scroll to them */}
              {["about", "AboutMe", "education", "experience", "hobbies"].map((p) => <Route key={p} path={p} element={<Home />} />)}
              <Route path="demo/:id" element={<Demo />} />
              <Route path="work" element={<Work />} />
              <Route path="contactme" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <CommandBar />
      </div>
    </BrowserRouter>
  );
}

export default LandingPage;
