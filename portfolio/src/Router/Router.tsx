import { BrowserRouter, Route, Routes } from "react-router-dom";
import { PreferencesProvider } from "../context/PreferencesContext";
import SmoothScroll from "../Components/Motion/SmoothScroll";
import Portfolio from "../Pages/Portfolio";
import ProjectDetail from "../Pages/ProjectDetail";
import MathPage from "../Pages/MathPage";
import EarthSpacePage from "../Pages/EarthSpacePage";
import NotFound from "../Pages/NotFound";

export default function Router() {
  return (
    <PreferencesProvider>
      <SmoothScroll>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Portfolio />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/math" element={<MathPage />} />
            <Route path="/earth-space" element={<EarthSpacePage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </SmoothScroll>
    </PreferencesProvider>
  );
}
