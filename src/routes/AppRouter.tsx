import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "../components/Layout";
import GlossaryPage from "../pages/GlossaryPage";
import HomePage from "../pages/HomePage";
import PeriodDetailPage from "../pages/PeriodDetailPage";
import PeriodsPage from "../pages/PeriodsPage";
import ReformDetailPage from "../pages/ReformDetailPage";
import ReformerDetailPage from "../pages/ReformerDetailPage";
import ReformersPage from "../pages/ReformersPage";
import ReformsPage from "../pages/ReformsPage";
import TimelinePage from "../pages/TimelinePage";

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/timeline" element={<TimelinePage />} />
        <Route path="/reforms" element={<ReformsPage />} />
        <Route path="/reforms/:id" element={<ReformDetailPage />} />
        <Route path="/reformers" element={<ReformersPage />} />
        <Route path="/reformers/:id" element={<ReformerDetailPage />} />
        <Route path="/periods" element={<PeriodsPage />} />
        <Route path="/periods/:id" element={<PeriodDetailPage />} />
        <Route path="/glossary" element={<GlossaryPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
